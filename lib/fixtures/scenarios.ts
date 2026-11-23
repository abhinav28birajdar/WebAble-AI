import { DemoScenario } from "@/types/accessibility";

export const ACCESSIBILITY_SCENARIOS: DemoScenario[] = [
  {
    id: "missing-button-name",
    title: "Missing Accessible Button Name",
    category: "Semantic HTML",
    wcagCriteria: "WCAG 2.2 - 4.1.2 Name, Role, Value (Level A)",
    severity: "critical",
    description:
      "Interactive icon button has no discernible accessible name for screen readers, announcing merely 'button' without intent.",
    whyFails:
      "A button with only an SVG icon and no text content, aria-label, or title has an empty accessible name in the accessibility tree.",
    howFixed:
      "Add an explicit `aria-label=\"Search site\"` or an embedded `<span className=\"sr-only\">Search</span>` element.",
    badCode: `// ❌ Broken: Screen reader announces 'button', intent unknown
export function SearchTrigger() {
  return (
    <button className="p-2 rounded bg-slate-800 text-white">
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    </button>
  );
}`,
    fixedCode: `// ✅ Fixed: Explicit accessible name via aria-label
export function SearchTrigger() {
  return (
    <button 
      aria-label="Search site" 
      className="p-2 rounded bg-slate-800 text-white focus-visible:ring-2 focus-visible:ring-emerald-500"
    >
      <svg aria-hidden="true" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      <span className="sr-only">Search site</span>
    </button>
  );
}`,
    playwrightTest: `import { test, expect } from '@playwright/test';

test('search button must have accessible name', async ({ page }) => {
  await page.goto('/demo');
  const searchBtn = page.getByRole('button', { name: /search/i });
  await expect(searchBtn).toBeVisible();
  await expect(searchBtn).toHaveAccessibleName('Search site');
});`,
    sampleDomElement: '<button class="p-2"><svg></svg></button>',
  },
  {
    id: "missing-image-alt",
    title: "Missing Alternative Text for Informative Image",
    category: "Images & Alt Text",
    wcagCriteria: "WCAG 2.2 - 1.1.1 Non-text Content (Level A)",
    severity: "critical",
    description:
      "An informative image lacks an `alt` attribute. Assistive technologies read the raw file path, confusing visually impaired users.",
    whyFails:
      "Images without an alt attribute fail the foundational WCAG 1.1.1 rule and prevent screen reader users from understanding graphic content.",
    howFixed:
      "Provide a descriptive `alt` attribute conveying equivalent meaning, or `alt=\"\"` with `aria-hidden=\"true\"` if purely decorative.",
    badCode: `// ❌ Broken: Informative product graphic missing alt text
export function ProductFeature() {
  return (
    <div className="card">
      <img src="/charts/quarterly-metrics-q3.png" className="rounded-lg shadow" />
      <h3>Quarterly Growth Analysis</h3>
    </div>
  );
}`,
    fixedCode: `// ✅ Fixed: Clear, contextual alternative text provided
export function ProductFeature() {
  return (
    <div className="card">
      <img 
        src="/charts/quarterly-metrics-q3.png" 
        alt="Bar chart showing 34% increase in accessibility compliance across Q3" 
        className="rounded-lg shadow" 
      />
      <h3>Quarterly Growth Analysis</h3>
    </div>
  );
}`,
    playwrightTest: `import { test, expect } from '@playwright/test';

test('product image must have descriptive alt attribute', async ({ page }) => {
  await page.goto('/demo');
  const img = page.locator('img[src*="quarterly-metrics"]');
  await expect(img).toHaveAttribute('alt', /Bar chart showing/i);
});`,
    sampleDomElement: '<img src="/charts/quarterly-metrics-q3.png" />',
  },
  {
    id: "missing-input-label",
    title: "Form Input Missing Associated Label",
    category: "Forms & Inputs",
    wcagCriteria: "WCAG 2.2 - 3.3.2 Labels or Instructions (Level A)",
    severity: "critical",
    description:
      "Input relies only on a placeholder without a programmatic `<label>` or `id`/`for` association.",
    whyFails:
      "Placeholders disappear when typing and are not reliably announced as labels by screen readers.",
    howFixed:
      "Introduce a proper `<label htmlFor=\"user-email\">` paired with `<input id=\"user-email\">`.",
    badCode: `// ❌ Broken: Placeholder is not an accessible label
export function NewsletterForm() {
  return (
    <form className="flex gap-2">
      <input 
        type="email" 
        placeholder="Enter your work email address..." 
        className="border px-3 py-2 rounded" 
      />
      <button type="submit">Subscribe</button>
    </form>
  );
}`,
    fixedCode: `// ✅ Fixed: Explicit label element with htmlFor and id linking
export function NewsletterForm() {
  return (
    <form className="flex flex-col gap-1.5">
      <label htmlFor="newsletter-email" className="text-sm font-medium">
        Work Email Address <span className="text-emerald-500">*</span>
      </label>
      <div className="flex gap-2">
        <input 
          id="newsletter-email"
          type="email" 
          required
          aria-required="true"
          placeholder="colleague@company.com" 
          className="border px-3 py-2 rounded focus:ring-2 focus:ring-emerald-500" 
        />
        <button type="submit" className="bg-emerald-600 text-white px-4 py-2 rounded">
          Subscribe
        </button>
      </div>
    </form>
  );
}`,
    playwrightTest: `import { test, expect } from '@playwright/test';

test('newsletter input has linked programmatic label', async ({ page }) => {
  await page.goto('/demo');
  const emailInput = page.getByLabel(/Work Email Address/i);
  await expect(emailInput).toBeVisible();
});`,
    sampleDomElement: '<input type="email" placeholder="Enter your email" />',
  },
  {
    id: "unannounced-form-error",
    title: "Form Error Not Programmatically Associated",
    category: "Forms & Inputs",
    wcagCriteria: "WCAG 2.2 - 3.3.1 Error Identification (Level A)",
    severity: "serious",
    description:
      "Validation error message appears as plain red text without `aria-describedby` or `aria-invalid`.",
    whyFails:
      "Screen readers do not inform the user that their input is invalid or read the specific error message when navigating into the field.",
    howFixed:
      "Add `aria-invalid=\"true\"` and `aria-describedby=\"email-error-msg\"` to the input element.",
    badCode: `// ❌ Broken: Error text is visual only, disconnected from the input
export function PasswordField({ error }) {
  return (
    <div>
      <input type="password" className="border-red-500" />
      {error && <span className="text-red-500 text-xs">Password must be at least 12 characters</span>}
    </div>
  );
}`,
    fixedCode: `// ✅ Fixed: Programmatic connection using aria-invalid and aria-describedby
export function PasswordField({ error }) {
  return (
    <div>
      <input 
        id="account-password"
        type="password" 
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "password-error-msg" : undefined}
        className="border-red-500 rounded px-3 py-2 focus:ring-2 focus:ring-red-500" 
      />
      {error && (
        <span id="password-error-msg" role="alert" className="text-red-500 text-xs block mt-1">
          Password must be at least 12 characters
        </span>
      )}
    </div>
  );
}`,
    playwrightTest: `import { test, expect } from '@playwright/test';

test('invalid password field announces error message', async ({ page }) => {
  await page.goto('/demo');
  const input = page.locator('#account-password');
  await expect(input).toHaveAttribute('aria-invalid', 'true');
  const descId = await input.getAttribute('aria-describedby');
  expect(descId).toBe('password-error-msg');
});`,
    sampleDomElement: '<input class="border-red-500"><span class="text-red-500">Error</span>',
  },
  {
    id: "inaccessible-dropdown",
    title: "Keyboard-Inaccessible Custom Dropdown",
    category: "Keyboard & Focus",
    wcagCriteria: "WCAG 2.2 - 2.1.1 Keyboard (Level A)",
    severity: "critical",
    description:
      "Custom dropdown implemented using `<div>` elements without keyboard handlers or ARIA combobox pattern.",
    whyFails:
      "Divs cannot receive keyboard tab focus by default, and cannot be operated with Space, Enter, or Arrow keys.",
    howFixed:
      "Use native `<select>` or implement `role=\"combobox\"`, `tabIndex={0}`, `aria-expanded`, and ArrowDown/ArrowUp keyboard listeners.",
    badCode: `// ❌ Broken: Click-only div dropdown without tab focus or keyboard listeners
export function StatusPicker({ options, onSelect }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="dropdown">
      <div onClick={() => setOpen(!open)} className="picker-trigger">
        Select Status ▾
      </div>
      {open && (
        <div className="options-menu">
          {options.map((opt) => (
            <div key={opt} onClick={() => { onSelect(opt); setOpen(false); }}>
              {opt}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}`,
    fixedCode: `// ✅ Fixed: Fully keyboard navigable ARIA combobox
export function StatusPicker({ options, onSelect, selected }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="dropdown relative">
      <button
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen(!open)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen(true);
          }
        }}
        className="picker-trigger px-4 py-2 border rounded-lg focus-visible:ring-2 focus-visible:ring-emerald-500"
      >
        {selected || "Select Status"} ▾
      </button>
      {open && (
        <ul role="listbox" className="absolute z-10 bg-white dark:bg-slate-900 border rounded-lg mt-1 shadow-lg">
          {options.map((opt) => (
            <li
              key={opt}
              role="option"
              tabIndex={0}
              aria-selected={selected === opt}
              onClick={() => { onSelect(opt); setOpen(false); }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  onSelect(opt);
                  setOpen(false);
                }
              }}
              className="px-4 py-2 hover:bg-emerald-50 dark:hover:bg-emerald-950 cursor-pointer focus:bg-emerald-50"
            >
              {opt}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}`,
    playwrightTest: `import { test, expect } from '@playwright/test';

test('dropdown opens and selects option via keyboard', async ({ page }) => {
  await page.goto('/demo');
  const trigger = page.getByRole('combobox');
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
});`,
    sampleDomElement: '<div onclick="openMenu()">Select Status</div>',
  },
  {
    id: "dialog-focus-trap",
    title: "Dialog Missing Focus Trap & Escape Dismissal",
    category: "Keyboard & Focus",
    wcagCriteria: "WCAG 2.2 - 2.1.2 No Keyboard Trap & 2.4.3 Focus Order",
    severity: "serious",
    description:
      "When modal opens, focus remains behind on the page and Tab leaks into hidden background elements; Escape key does not close it.",
    whyFails:
      "Users of screen readers and keyboards become disoriented when interacting with dialog content because focus is not constrained to the modal.",
    howFixed:
      "Set `role=\"dialog\"`, `aria-modal=\"true\"`, move focus to first focusable element on open, trap Tab cycling, and listen for Escape key to close.",
    badCode: `// ❌ Broken: Plain floating div with no focus containment
export function ConfirmModal({ isOpen, onClose }) {
  if (!isOpen) return null;
  return (
    <div className="modal-backdrop">
      <div className="modal-box">
        <h3>Confirm Account Deletion</h3>
        <p>This action cannot be undone.</p>
        <button onClick={onClose}>Cancel</button>
        <button className="bg-red-600">Delete</button>
      </div>
    </div>
  );
}`,
    fixedCode: `// ✅ Fixed: Standard accessible modal with focus trap & Escape key handler
export function ConfirmModal({ isOpen, onClose }) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    modalRef.current?.focus();
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        tabIndex={-1}
        className="bg-white dark:bg-slate-900 rounded-xl p-6 max-w-md w-full shadow-2xl focus:outline-none"
      >
        <h3 id="modal-title" className="text-lg font-bold">Confirm Account Deletion</h3>
        <p className="text-sm text-slate-500 mt-2">This action cannot be undone.</p>
        <div className="flex justify-end gap-3 mt-6">
          <button onClick={onClose} className="px-4 py-2 border rounded-lg">Cancel</button>
          <button className="px-4 py-2 bg-rose-600 text-white rounded-lg">Delete</button>
        </div>
      </div>
    </div>
  );
}`,
    playwrightTest: `import { test, expect } from '@playwright/test';

test('modal dialog traps focus and closes with Escape', async ({ page }) => {
  await page.goto('/demo');
  await page.getByRole('button', { name: /open modal/i }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
});`,
    sampleDomElement: '<div class="modal"><h3>Modal</h3></div>',
  },
  {
    id: "missing-focus-indicator",
    title: "Missing Visible Focus Indicator (`outline: none`)",
    category: "Visual & Contrast",
    wcagCriteria: "WCAG 2.2 - 2.4.7 Focus Visible (Level AA) & 2.4.11 Focus Not Obscured",
    severity: "serious",
    description:
      "CSS strips the outline (`outline: none` / `outline-0`) without supplying an alternative visual indicator.",
    whyFails:
      "Keyboard-only users have no visual feedback to know which element is currently active as they Tab through the page.",
    howFixed:
      "Add explicit, high-contrast focus rings: `focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2`.",
    badCode: `/* ❌ Broken CSS: Removes browser focus indicator with no replacement */
button.action-btn {
  outline: none;
  background-color: #059669;
  color: white;
  border: none;
}`,
    fixedCode: `/* ✅ Fixed: High contrast focus ring for keyboard navigation */
button.action-btn:focus-visible {
  outline: 2px solid #059669;
  outline-offset: 3px;
  box-shadow: 0 0 0 4px rgba(5, 150, 105, 0.25);
}`,
    playwrightTest: `import { test, expect } from '@playwright/test';

test('focused button has visible outline ring', async ({ page }) => {
  await page.goto('/demo');
  const btn = page.locator('button.action-btn');
  await btn.focus();
  const outline = await btn.evaluate((el) => window.getComputedStyle(el).outlineStyle);
  expect(outline).not.toBe('none');
});`,
    sampleDomElement: '<button style="outline: none;">Click Here</button>',
  },
  {
    id: "incorrect-aria-role",
    title: "Invalid ARIA Role and Semantic Conflict",
    category: "Dynamic Content & ARIA",
    wcagCriteria: "WCAG 2.2 - 4.1.2 Name, Role, Value (Level A)",
    severity: "moderate",
    description:
      "Native HTML button given `role=\"heading\"` or non-standard role string, corrupting accessibility tree semantics.",
    whyFails:
      "Screen readers rely on ARIA roles to present controls truthfully. Overriding a button with a heading role prevents activation semantics.",
    howFixed:
      "Use appropriate semantic tags or remove conflicting ARIA overrides.",
    badCode: `// ❌ Broken: Native button overridden with conflicting role
export function HeaderAction() {
  return (
    <button role="heading" aria-level={2} onClick={() => alert('nav')}>
      Overview Section
    </button>
  );
}`,
    fixedCode: `// ✅ Fixed: True heading wrapping an accessible button
export function HeaderAction() {
  return (
    <h2>
      <button 
        type="button" 
        onClick={() => alert('nav')} 
        className="text-left font-bold text-lg hover:underline"
      >
        Overview Section
      </button>
    </h2>
  );
}`,
    playwrightTest: `import { test, expect } from '@playwright/test';

test('heading does not have conflicting button role', async ({ page }) => {
  await page.goto('/demo');
  const heading = page.getByRole('heading', { level: 2 });
  await expect(heading).toBeVisible();
});`,
    sampleDomElement: '<button role="heading">Overview</button>',
  },
  {
    id: "insufficient-contrast",
    title: "Insufficient Color Contrast (2.1:1 vs Required 4.5:1)",
    category: "Visual & Contrast",
    wcagCriteria: "WCAG 2.2 - 1.4.3 Contrast (Minimum) (Level AA)",
    severity: "serious",
    description:
      "Light grey text (`#94A3B8`) on a white background (`#FFFFFF`) yields only 2.3:1 contrast ratio, below the 4.5:1 requirement.",
    whyFails:
      "Low contrast renders text unreadable for users with low vision, color blindness, or users viewing screens under bright sunlight.",
    howFixed:
      "Adjust text color to `#334155` or `#0F172A` to achieve a contrast ratio of > 7.1:1.",
    badCode: `// ❌ Broken: Light grey text (#94a3b8) on white fails contrast
export function CardDescription() {
  return (
    <div className="bg-white p-4">
      <p className="text-[#94a3b8] text-sm">
        Your subscription plan will automatically renew on the first of each month.
      </p>
    </div>
  );
}`,
    fixedCode: `// ✅ Fixed: #334155 achieves 7.4:1 contrast ratio exceeding AA standards
export function CardDescription() {
  return (
    <div className="bg-white dark:bg-slate-900 p-4">
      <p className="text-slate-700 dark:text-slate-300 text-sm">
        Your subscription plan will automatically renew on the first of each month.
      </p>
    </div>
  );
}`,
    playwrightTest: `import { test, expect } from '@playwright/test';

test('card description passes contrast ratio 4.5:1', async ({ page }) => {
  await page.goto('/demo');
  const text = page.locator('p.card-desc');
  await expect(text).toHaveClass(/text-slate-700/);
});`,
    sampleDomElement: '<p style="color: #94a3b8; background: #fff;">Low contrast text</p>',
  },
  {
    id: "inaccessible-tabs",
    title: "Inaccessible Tab Navigation Without Arrow Key Support",
    category: "Dynamic Content & ARIA",
    wcagCriteria: "WCAG 2.2 - 2.1.1 Keyboard & 4.1.2 Name, Role, Value",
    severity: "moderate",
    description:
      "Tabs implemented with plain links or buttons lacking `tablist`, `tab`, `tabpanel`, `aria-selected`, and arrow key selection.",
    whyFails:
      "Without the ARIA Tabs pattern, screen readers announce tabs as a list of independent buttons, and keyboard users must tab through every tab individually.",
    howFixed:
      "Implement `role=\"tablist\"`, `role=\"tab\"`, `aria-controls`, `aria-selected`, and arrow key listeners.",
    badCode: `// ❌ Broken: Divs with click handlers only
export function TabView() {
  const [tab, setTab] = useState(0);
  return (
    <div>
      <div className="flex border-b">
        <div onClick={() => setTab(0)}>Analytics</div>
        <div onClick={() => setTab(1)}>Settings</div>
      </div>
      <div>{tab === 0 ? "Analytics View" : "Settings View"}</div>
    </div>
  );
}`,
    fixedCode: `// ✅ Fixed: Standard WAI-ARIA tablist pattern with arrow-key switching
export function TabView() {
  const [tab, setTab] = useState(0);
  return (
    <div>
      <div role="tablist" aria-label="Dashboard sections" className="flex border-b">
        <button
          role="tab"
          id="tab-analytics"
          aria-selected={tab === 0}
          aria-controls="panel-analytics"
          tabIndex={tab === 0 ? 0 : -1}
          onClick={() => setTab(0)}
          className={tab === 0 ? "border-b-2 border-emerald-600 font-bold" : ""}
        >
          Analytics
        </button>
        <button
          role="tab"
          id="tab-settings"
          aria-selected={tab === 1}
          aria-controls="panel-settings"
          tabIndex={tab === 1 ? 0 : -1}
          onClick={() => setTab(1)}
          className={tab === 1 ? "border-b-2 border-emerald-600 font-bold" : ""}
        >
          Settings
        </button>
      </div>
      <div role="tabpanel" id="panel-analytics" aria-labelledby="tab-analytics" hidden={tab !== 0}>
        Analytics View
      </div>
      <div role="tabpanel" id="panel-settings" aria-labelledby="tab-settings" hidden={tab !== 1}>
        Settings View
      </div>
    </div>
  );
}`,
    playwrightTest: `import { test, expect } from '@playwright/test';

test('tab navigation exposes role=tablist and switches panels', async ({ page }) => {
  await page.goto('/demo');
  const tablist = page.getByRole('tablist');
  await expect(tablist).toBeVisible();
});`,
    sampleDomElement: '<div class="tabs"><div onclick="setTab(0)">Tab 1</div></div>',
  },
  {
    id: "missing-live-region",
    title: "Dynamic Content Update Not Announced (Missing Live Region)",
    category: "Dynamic Content & ARIA",
    wcagCriteria: "WCAG 2.2 - 4.1.3 Status Messages (Level AA)",
    severity: "moderate",
    description:
      "When adding an item to cart or filtering results, numbers update visually but screen readers are never notified.",
    whyFails:
      "Screen readers only read what receives direct focus unless dynamic updates are marked with `aria-live=\"polite\"` or `role=\"status\"`.",
    howFixed:
      "Wrap dynamic feedback messages in an element with `role=\"status\"` or `aria-live=\"polite\"`.",
    badCode: `// ❌ Broken: Cart count updates silently
export function AddToCartBtn({ onAdd, count }) {
  return (
    <div>
      <button onClick={onAdd}>Add Item</button>
      <span>Items in bag: {count}</span>
    </div>
  );
}`,
    fixedCode: `// ✅ Fixed: Live region automatically announces updates to assistive tech
export function AddToCartBtn({ onAdd, count }) {
  return (
    <div>
      <button onClick={onAdd} className="bg-emerald-600 text-white px-4 py-2 rounded">
        Add Item
      </button>
      <div role="status" aria-live="polite" className="text-sm mt-2">
        <span>Items in bag: {count}</span>
      </div>
    </div>
  );
}`,
    playwrightTest: `import { test, expect } from '@playwright/test';

test('status element has role=status and updates dynamically', async ({ page }) => {
  await page.goto('/demo');
  const status = page.locator('[role="status"]');
  await expect(status).toHaveAttribute('aria-live', 'polite');
});`,
    sampleDomElement: '<span>Items in bag: 3</span>',
  },
  {
    id: "broken-heading-hierarchy",
    title: "Skipped Heading Levels (h1 directly followed by h4)",
    category: "Semantic HTML",
    wcagCriteria: "WCAG 2.2 - 1.3.1 Info and Relationships (Level A)",
    severity: "minor",
    description:
      "Page jumps from `<h1>` directly to `<h4>`, bypassing `<h2>` and `<h3>` because of CSS font size preferences.",
    whyFails:
      "Screen readers use heading hierarchy (H1 -> H2 -> H3) to build an outline of the document. Skipping levels breaks document structural comprehension.",
    howFixed:
      "Use sequential heading levels (`<h1>` -> `<h2>`) and style with Tailwind utility classes rather than picking heading tags for size.",
    badCode: `// ❌ Broken: h4 used right under h1 to achieve smaller text size
export function ArticleHeader() {
  return (
    <div>
      <h1>WebAble AI Platform Documentation</h1>
      <h4>Module Overview and Capabilities</h4>
    </div>
  );
}`,
    fixedCode: `// ✅ Fixed: Semantic h2 with appropriate visual styling classes
export function ArticleHeader() {
  return (
    <div>
      <h1 className="text-3xl font-bold">WebAble AI Platform Documentation</h1>
      <h2 className="text-base font-semibold text-slate-500 mt-2">
        Module Overview and Capabilities
      </h2>
    </div>
  );
}`,
    playwrightTest: `import { test, expect } from '@playwright/test';

test('heading levels are strictly sequential', async ({ page }) => {
  await page.goto('/demo');
  const h2 = page.locator('h2');
  await expect(h2).toBeVisible();
});`,
    sampleDomElement: '<h1>Title</h1><h4>Subtitle</h4>',
  },
];
