// @ts-check

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const PAPER = '/paper/library';

/**
 * Manually built so the left rail doubles as the paper's own table of
 * contents (a "default template" left sidebar), instead of a doc-nav
 * sidebar on the left plus a separate on-page TOC on the right.
 *
 * Each link's #anchor must match the {#anchor} at the end of a heading
 * in whitepaper.md. If you rename a heading's anchor, change it here too.
 */

const sidebars = {
  tutorialSidebar: [
    {
      type: 'doc',
      id: 'library',
      label: 'Improving the UCSB Library',
      className: 'sidebar-paper-title',
    },
    {
      type: 'html',
      value: '<div class="sidebar-contents-label">Contents</div>',
      defaultStyle: true,
    },
    {type: 'link', label: '1. Executive Summary', href: `${PAPER}#executive`},
    {
      type: 'link',
      label: '2. Introduction & Context',
      href: `${PAPER}#introduction`,
    },
    {type: 'link', label: '3. Current Challenges at the UCSB Library', href: `${PAPER}#challenges`},
    {type: 'link', label: '4. Similar Problems at Other Universities', href: `${PAPER}#similarproblems`},
    {type: 'link', label: '5. Solutions Implemented at Other Universities', href: `${PAPER}#othersolutions`},
    {type: 'link', label: '6. Proposed Plan for the UCSB Library', href: `${PAPER}#proposedplan`},
    {type: 'link', label: '7. Implementation & Cost Analysis', href: `${PAPER}#implementation`},
    {type: 'link', label: '8. Conclusion & Recommendations', href: `${PAPER}#conclusion`},
    {
      type: 'link',
      label: 'Appendix A',
      href: `${PAPER}#appendix-a`,
      className: 'sidebar-contents-minor',
    },
    {
      type: 'link',
      label: 'References',
      href: `${PAPER}#references`,
      className: 'sidebar-contents-minor',
    },
  ],
};

export default sidebars;
