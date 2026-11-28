import asyncio
import ipaddress
import socket
from urllib.parse import urlsplit


class UnsafeTargetError(ValueError):
    pass


def validate_target_url(raw_url: str) -> str:
    try:
        parsed = urlsplit(raw_url.strip())
        port = parsed.port
    except ValueError as exc:
        raise UnsafeTargetError("The target URL is malformed.") from exc

    if parsed.scheme not in {"http", "https"} or not parsed.hostname:
        raise UnsafeTargetError("Only absolute HTTP and HTTPS URLs are allowed.")
    if parsed.username is not None or parsed.password is not None:
        raise UnsafeTargetError("URLs containing credentials are not allowed.")
    if port not in {None, 80, 443}:
        raise UnsafeTargetError("Only the standard HTTP and HTTPS ports are allowed.")

    hostname = parsed.hostname.rstrip(".").lower()
    if hostname == "metadata.google.internal" or hostname.endswith(".internal"):
        raise UnsafeTargetError("Internal and cloud metadata hosts are not allowed.")

    try:
        address = ipaddress.ip_address(hostname)
    except ValueError:
        if "." not in hostname or hostname == "localhost":
            raise UnsafeTargetError("Local and single-label hosts are not allowed.")
    else:
        if not address.is_global:
            raise UnsafeTargetError("Private, reserved, and local IP addresses are not allowed.")

    return parsed.geturl()


async def resolve_public_host(hostname: str, port: int) -> set[str]:
    try:
        async with asyncio.timeout(3):
            records = await asyncio.get_running_loop().getaddrinfo(
                hostname, port, type=socket.SOCK_STREAM
            )
    except TimeoutError as exc:
        raise UnsafeTargetError("Target DNS resolution timed out.") from exc
    except (OSError, socket.gaierror) as exc:
        raise UnsafeTargetError("The target host could not be resolved.") from exc

    addresses = {record[4][0] for record in records}
    if not addresses:
        raise UnsafeTargetError("The target host did not resolve to an address.")
    for raw_address in addresses:
        try:
            address = ipaddress.ip_address(raw_address)
        except ValueError as exc:
            raise UnsafeTargetError("The target host resolved to an invalid address.") from exc
        if not address.is_global:
            raise UnsafeTargetError(
                "The target host resolves to a private, reserved, or local address."
            )
    return addresses


async def validate_resolved_url(url: str) -> str:
    clean_url = validate_target_url(url)
    parsed = urlsplit(clean_url)
    await resolve_public_host(parsed.hostname or "", parsed.port or (443 if parsed.scheme == "https" else 80))
    return clean_url
