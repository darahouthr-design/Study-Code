import type { DesignDocument, DesignNode, FramePreset, UiAssetPreset } from '../types/designStudio';

export const FRAME_PRESETS: FramePreset[] = [
  { id: 'iphone-16', label: 'iPhone 16 Pro', category: 'Mobile', width: 393, height: 852 },
  { id: 'android-pixel', label: 'Android Compact', category: 'Mobile', width: 412, height: 915 },
  { id: 'ipad-mini', label: 'Tablet 10"', category: 'Tablet', width: 768, height: 1024 },
  { id: 'desktop-1440', label: 'Desktop 1440', category: 'Desktop', width: 1440, height: 900 },
  { id: 'card-tile', label: 'UI Card Frame', category: 'Component', width: 360, height: 480 },
];

export const COLOR_SWATCHES = [
  '#FFFFFF',
  '#F8FAFC',
  '#E2E8F0',
  '#94A3B8',
  '#1E293B',
  '#0F172A',
  '#2563EB',
  '#0EA5E9',
  '#10B981',
  '#F59E0B',
  '#EF4444',
  '#6366F1',
];

export const FONT_FAMILIES = [
  'Plus Jakarta Sans',
  'DM Sans',
  'Noto Sans Khmer',
  'Khmer OS Fasthand',
  'JetBrains Mono',
];

function uid(prefix = 'node'): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export const UI_ASSET_PRESETS: UiAssetPreset[] = [
  {
    id: 'primary-button',
    label: 'Primary CTA Button',
    category: 'Controls',
    buildNodes: (pageId, parentId, x, y) => [
      {
        id: uid('btn'),
        pageId,
        parentId,
        type: 'rect',
        name: 'Primary Button',
        x,
        y,
        width: 220,
        height: 48,
        fill: '#2563EB',
        opacity: 1,
        stroke: '#1D4ED8',
        strokeWidth: 0,
        cornerRadius: 10,
        visible: true,
        locked: false,
        shadow: true,
        text: 'Continue',
        fontSize: 15,
        fontWeight: 600,
        fontFamily: 'Plus Jakarta Sans',
        textAlign: 'center',
        textColor: '#FFFFFF',
      },
    ],
  },
  {
    id: 'text-input',
    label: 'Input Field',
    category: 'Forms',
    buildNodes: (pageId, parentId, x, y) => [
      {
        id: uid('input-bg'),
        pageId,
        parentId,
        type: 'rect',
        name: 'Input Box',
        x,
        y,
        width: 312,
        height: 46,
        fill: '#FFFFFF',
        opacity: 1,
        stroke: '#CBD5E1',
        strokeWidth: 1,
        cornerRadius: 10,
        visible: true,
        locked: false,
        text: 'name@company.com',
        fontSize: 14,
        fontWeight: 400,
        fontFamily: 'DM Sans',
        textAlign: 'left',
        textColor: '#64748B',
      },
    ],
  },
  {
    id: 'stat-card',
    label: 'Metric Card',
    category: 'Cards',
    buildNodes: (pageId, parentId, x, y) => {
      const cardId = uid('card');
      return [
        {
          id: cardId,
          pageId,
          parentId,
          type: 'rect',
          name: 'Stat Card Container',
          x,
          y,
          width: 312,
          height: 112,
          fill: '#FFFFFF',
          opacity: 1,
          stroke: '#E2E8F0',
          strokeWidth: 1,
          cornerRadius: 14,
          visible: true,
          locked: false,
          shadow: true,
        },
        {
          id: uid('card-label'),
          pageId,
          parentId,
          type: 'text',
          name: 'Metric Label',
          x: x + 18,
          y: y + 18,
          width: 220,
          height: 22,
          fill: 'transparent',
          opacity: 1,
          stroke: 'transparent',
          strokeWidth: 0,
          cornerRadius: 0,
          visible: true,
          locked: false,
          text: 'Available Balance',
          fontSize: 13,
          fontWeight: 500,
          fontFamily: 'DM Sans',
          textAlign: 'left',
          textColor: '#64748B',
        },
        {
          id: uid('card-val'),
          pageId,
          parentId,
          type: 'text',
          name: 'Metric Value',
          x: x + 18,
          y: y + 48,
          width: 240,
          height: 36,
          fill: 'transparent',
          opacity: 1,
          stroke: 'transparent',
          strokeWidth: 0,
          cornerRadius: 0,
          visible: true,
          locked: false,
          text: '$12,480.00',
          fontSize: 28,
          fontWeight: 700,
          fontFamily: 'Plus Jakarta Sans',
          textAlign: 'left',
          textColor: '#0F172A',
        },
      ];
    },
  },
  {
    id: 'mobile-navbar',
    label: 'Top App Bar',
    category: 'Navigation',
    buildNodes: (pageId, parentId, x, y) => [
      {
        id: uid('nav'),
        pageId,
        parentId,
        type: 'rect',
        name: 'App Header Bar',
        x,
        y,
        width: 393,
        height: 56,
        fill: '#FFFFFF',
        opacity: 1,
        stroke: '#E2E8F0',
        strokeWidth: 1,
        cornerRadius: 0,
        visible: true,
        locked: false,
        text: 'Dashboard',
        fontSize: 16,
        fontWeight: 700,
        fontFamily: 'Plus Jakarta Sans',
        textAlign: 'center',
        textColor: '#0F172A',
      },
    ],
  },
  {
    id: 'bottom-tabs',
    label: 'Bottom Tab Bar',
    category: 'Navigation',
    buildNodes: (pageId, parentId, x, y) => [
      {
        id: uid('tabs'),
        pageId,
        parentId,
        type: 'rect',
        name: 'Bottom Navigation',
        x,
        y,
        width: 393,
        height: 68,
        fill: '#0F172A',
        opacity: 1,
        stroke: '#1E293B',
        strokeWidth: 1,
        cornerRadius: 0,
        visible: true,
        locked: false,
        text: 'Home   ·   Analytics   ·   Cards   ·   Profile',
        fontSize: 12,
        fontWeight: 600,
        fontFamily: 'DM Sans',
        textAlign: 'center',
        textColor: '#F8FAFC',
      },
    ],
  },
  {
    id: 'avatar-circle',
    label: 'User Avatar',
    category: 'Media',
    buildNodes: (pageId, parentId, x, y) => [
      {
        id: uid('avatar'),
        pageId,
        parentId,
        type: 'ellipse',
        name: 'Profile Avatar',
        x,
        y,
        width: 48,
        height: 48,
        fill: '#2563EB',
        opacity: 1,
        stroke: '#DBEAFE',
        strokeWidth: 2,
        cornerRadius: 999,
        visible: true,
        locked: false,
        text: 'DA',
        fontSize: 15,
        fontWeight: 700,
        fontFamily: 'Plus Jakarta Sans',
        textAlign: 'center',
        textColor: '#FFFFFF',
      },
    ],
  },
];

export const DESIGN_TEMPLATES: Array<{
  id: string;
  name: string;
  subtitle: string;
  build: () => DesignDocument;
}> = [
  {
    id: 'fintech-mobile-kit',
    name: 'FinTech Mobile App (2 Prototype Screens)',
    subtitle: 'Interactive Sign In -> Wallet Home screens ready for Prototype playback & Flutter/CSS export.',
    build: () => {
      const p1 = 'page-mobile';
      const p2 = 'page-tokens';
      const f1 = 'frame-login';
      const f2 = 'frame-home';
      const nodes: DesignNode[] = [
        // Frame 1: Sign In Screen
        {
          id: f1,
          pageId: p1,
          parentId: null,
          type: 'frame',
          name: '01 · Sign In Screen',
          x: 100,
          y: 80,
          width: 393,
          height: 852,
          fill: '#F8FAFC',
          opacity: 1,
          stroke: '#CBD5E1',
          strokeWidth: 1,
          cornerRadius: 36,
          visible: true,
          locked: false,
          shadow: true,
          clipContent: true,
        },
        {
          id: 'n-login-hero',
          pageId: p1,
          parentId: f1,
          type: 'rect',
          name: 'Top Brand Banner',
          x: 0,
          y: 0,
          width: 393,
          height: 230,
          fill: '#0F172A',
          opacity: 1,
          stroke: 'transparent',
          strokeWidth: 0,
          cornerRadius: 0,
          visible: true,
          locked: false,
        },
        {
          id: 'n-login-badge',
          pageId: p1,
          parentId: f1,
          type: 'ellipse',
          name: 'Brand Mark',
          x: 32,
          y: 58,
          width: 44,
          height: 44,
          fill: '#2563EB',
          opacity: 1,
          stroke: '#60A5FA',
          strokeWidth: 2,
          cornerRadius: 999,
          visible: true,
          locked: false,
          text: 'KP',
          fontSize: 15,
          fontWeight: 700,
          fontFamily: 'Plus Jakarta Sans',
          textAlign: 'center',
          textColor: '#FFFFFF',
        },
        {
          id: 'n-login-title',
          pageId: p1,
          parentId: f1,
          type: 'text',
          name: 'Welcome Heading',
          x: 32,
          y: 122,
          width: 329,
          height: 44,
          fill: 'transparent',
          opacity: 1,
          stroke: 'transparent',
          strokeWidth: 0,
          cornerRadius: 0,
          visible: true,
          locked: false,
          text: 'KhmerPay Studio',
          fontSize: 28,
          fontWeight: 700,
          fontFamily: 'Plus Jakarta Sans',
          textAlign: 'left',
          textColor: '#FFFFFF',
        },
        {
          id: 'n-login-sub',
          pageId: p1,
          parentId: f1,
          type: 'text',
          name: 'Welcome Subtext',
          x: 32,
          y: 168,
          width: 329,
          height: 36,
          fill: 'transparent',
          opacity: 0.85,
          stroke: 'transparent',
          strokeWidth: 0,
          cornerRadius: 0,
          visible: true,
          locked: false,
          text: 'Sign in to access multi-currency wallets',
          fontSize: 14,
          fontWeight: 400,
          fontFamily: 'DM Sans',
          textAlign: 'left',
          textColor: '#CBD5E1',
        },
        {
          id: 'n-login-card',
          pageId: p1,
          parentId: f1,
          type: 'rect',
          name: 'Form Sheet',
          x: 24,
          y: 260,
          width: 345,
          height: 330,
          fill: '#FFFFFF',
          opacity: 1,
          stroke: '#E2E8F0',
          strokeWidth: 1,
          cornerRadius: 20,
          visible: true,
          locked: false,
          shadow: true,
        },
        {
          id: 'n-login-email-lbl',
          pageId: p1,
          parentId: f1,
          type: 'text',
          name: 'Email Label',
          x: 44,
          y: 288,
          width: 260,
          height: 22,
          fill: 'transparent',
          opacity: 1,
          stroke: 'transparent',
          strokeWidth: 0,
          cornerRadius: 0,
          visible: true,
          locked: false,
          text: 'Email Address',
          fontSize: 13,
          fontWeight: 600,
          fontFamily: 'DM Sans',
          textAlign: 'left',
          textColor: '#334155',
        },
        {
          id: 'n-login-email',
          pageId: p1,
          parentId: f1,
          type: 'rect',
          name: 'Email Input',
          x: 44,
          y: 316,
          width: 305,
          height: 46,
          fill: '#F8FAFC',
          opacity: 1,
          stroke: '#CBD5E1',
          strokeWidth: 1,
          cornerRadius: 10,
          visible: true,
          locked: false,
          text: 'dara.dev@academy.kh',
          fontSize: 14,
          fontWeight: 400,
          fontFamily: 'DM Sans',
          textAlign: 'left',
          textColor: '#0F172A',
        },
        {
          id: 'n-login-pass-lbl',
          pageId: p1,
          parentId: f1,
          type: 'text',
          name: 'Password Label',
          x: 44,
          y: 382,
          width: 260,
          height: 22,
          fill: 'transparent',
          opacity: 1,
          stroke: 'transparent',
          strokeWidth: 0,
          cornerRadius: 0,
          visible: true,
          locked: false,
          text: 'Password',
          fontSize: 13,
          fontWeight: 600,
          fontFamily: 'DM Sans',
          textAlign: 'left',
          textColor: '#334155',
        },
        {
          id: 'n-login-pass',
          pageId: p1,
          parentId: f1,
          type: 'rect',
          name: 'Password Input',
          x: 44,
          y: 410,
          width: 305,
          height: 46,
          fill: '#F8FAFC',
          opacity: 1,
          stroke: '#CBD5E1',
          strokeWidth: 1,
          cornerRadius: 10,
          visible: true,
          locked: false,
          text: '••••••••••••',
          fontSize: 14,
          fontWeight: 400,
          fontFamily: 'DM Sans',
          textAlign: 'left',
          textColor: '#0F172A',
        },
        {
          id: 'n-login-cta',
          pageId: p1,
          parentId: f1,
          type: 'rect',
          name: 'Sign In Button (Tap to Home)',
          x: 44,
          y: 486,
          width: 305,
          height: 50,
          fill: '#2563EB',
          opacity: 1,
          stroke: '#1D4ED8',
          strokeWidth: 0,
          cornerRadius: 12,
          visible: true,
          locked: false,
          shadow: true,
          text: 'Sign In to Wallet ->',
          fontSize: 15,
          fontWeight: 700,
          fontFamily: 'Plus Jakarta Sans',
          textAlign: 'center',
          textColor: '#FFFFFF',
          prototypeTargetFrameId: f2,
          prototypeTransition: 'slide-left',
        },
        {
          id: 'n-login-footer',
          pageId: p1,
          parentId: f1,
          type: 'text',
          name: 'Hint Text',
          x: 32,
          y: 625,
          width: 329,
          height: 24,
          fill: 'transparent',
          opacity: 1,
          stroke: 'transparent',
          strokeWidth: 0,
          cornerRadius: 0,
          visible: true,
          locked: false,
          text: 'Click "Sign In" in Present mode to navigate',
          fontSize: 12,
          fontWeight: 500,
          fontFamily: 'DM Sans',
          textAlign: 'center',
          textColor: '#64748B',
        },

        // Frame 2: Wallet Home Screen
        {
          id: f2,
          pageId: p1,
          parentId: null,
          type: 'frame',
          name: '02 · Wallet Home',
          x: 560,
          y: 80,
          width: 393,
          height: 852,
          fill: '#F8FAFC',
          opacity: 1,
          stroke: '#CBD5E1',
          strokeWidth: 1,
          cornerRadius: 36,
          visible: true,
          locked: false,
          shadow: true,
          clipContent: true,
        },
        {
          id: 'n-home-header',
          pageId: p1,
          parentId: f2,
          type: 'text',
          name: 'Greeting Title',
          x: 24,
          y: 44,
          width: 240,
          height: 30,
          fill: 'transparent',
          opacity: 1,
          stroke: 'transparent',
          strokeWidth: 0,
          cornerRadius: 0,
          visible: true,
          locked: false,
          text: 'Good Morning, Dara',
          fontSize: 20,
          fontWeight: 700,
          fontFamily: 'Plus Jakarta Sans',
          textAlign: 'left',
          textColor: '#0F172A',
        },
        {
          id: 'n-home-avatar',
          pageId: p1,
          parentId: f2,
          type: 'ellipse',
          name: 'Profile Avatar (Back)',
          x: 324,
          y: 38,
          width: 44,
          height: 44,
          fill: '#0F172A',
          opacity: 1,
          stroke: '#E2E8F0',
          strokeWidth: 1,
          cornerRadius: 999,
          visible: true,
          locked: false,
          text: 'DR',
          fontSize: 14,
          fontWeight: 700,
          fontFamily: 'Plus Jakarta Sans',
          textAlign: 'center',
          textColor: '#FFFFFF',
          prototypeTargetFrameId: f1,
          prototypeTransition: 'dissolve',
        },
        {
          id: 'n-home-balance-card',
          pageId: p1,
          parentId: f2,
          type: 'rect',
          name: 'Balance Hero Card',
          x: 24,
          y: 102,
          width: 345,
          height: 164,
          fill: '#0F172A',
          opacity: 1,
          stroke: '#1E293B',
          strokeWidth: 1,
          cornerRadius: 20,
          visible: true,
          locked: false,
          shadow: true,
        },
        {
          id: 'n-home-balance-lbl',
          pageId: p1,
          parentId: f2,
          type: 'text',
          name: 'Balance Label',
          x: 44,
          y: 124,
          width: 200,
          height: 20,
          fill: 'transparent',
          opacity: 0.75,
          stroke: 'transparent',
          strokeWidth: 0,
          cornerRadius: 0,
          visible: true,
          locked: false,
          text: 'Total Wallet Balance',
          fontSize: 13,
          fontWeight: 500,
          fontFamily: 'DM Sans',
          textAlign: 'left',
          textColor: '#CBD5E1',
        },
        {
          id: 'n-home-balance-val',
          pageId: p1,
          parentId: f2,
          type: 'text',
          name: 'Balance Amount',
          x: 44,
          y: 152,
          width: 280,
          height: 42,
          fill: 'transparent',
          opacity: 1,
          stroke: 'transparent',
          strokeWidth: 0,
          cornerRadius: 0,
          visible: true,
          locked: false,
          text: '$18,940.50',
          fontSize: 32,
          fontWeight: 700,
          fontFamily: 'Plus Jakarta Sans',
          textAlign: 'left',
          textColor: '#FFFFFF',
        },
        {
          id: 'n-home-send-btn',
          pageId: p1,
          parentId: f2,
          type: 'rect',
          name: 'Send Button',
          x: 44,
          y: 210,
          width: 144,
          height: 38,
          fill: '#2563EB',
          opacity: 1,
          stroke: 'transparent',
          strokeWidth: 0,
          cornerRadius: 10,
          visible: true,
          locked: false,
          text: 'Send Money',
          fontSize: 13,
          fontWeight: 600,
          fontFamily: 'Plus Jakarta Sans',
          textAlign: 'center',
          textColor: '#FFFFFF',
        },
        {
          id: 'n-home-scan-btn',
          pageId: p1,
          parentId: f2,
          type: 'rect',
          name: 'KHQR Button',
          x: 202,
          y: 210,
          width: 144,
          height: 38,
          fill: '#1E293B',
          opacity: 1,
          stroke: '#334155',
          strokeWidth: 1,
          cornerRadius: 10,
          visible: true,
          locked: false,
          text: 'Scan KHQR',
          fontSize: 13,
          fontWeight: 600,
          fontFamily: 'Plus Jakarta Sans',
          textAlign: 'center',
          textColor: '#F8FAFC',
        },
        {
          id: 'n-home-tx-title',
          pageId: p1,
          parentId: f2,
          type: 'text',
          name: 'Activity Title',
          x: 24,
          y: 294,
          width: 240,
          height: 24,
          fill: 'transparent',
          opacity: 1,
          stroke: 'transparent',
          strokeWidth: 0,
          cornerRadius: 0,
          visible: true,
          locked: false,
          text: 'Recent Transactions',
          fontSize: 16,
          fontWeight: 700,
          fontFamily: 'Plus Jakarta Sans',
          textAlign: 'left',
          textColor: '#0F172A',
        },
        {
          id: 'n-home-tx1',
          pageId: p1,
          parentId: f2,
          type: 'rect',
          name: 'Transaction Card 1',
          x: 24,
          y: 332,
          width: 345,
          height: 72,
          fill: '#FFFFFF',
          opacity: 1,
          stroke: '#E2E8F0',
          strokeWidth: 1,
          cornerRadius: 14,
          visible: true,
          locked: false,
          text: 'Cloud Hosting · -$24.00',
          fontSize: 14,
          fontWeight: 600,
          fontFamily: 'DM Sans',
          textAlign: 'left',
          textColor: '#0F172A',
        },
        {
          id: 'n-home-tx2',
          pageId: p1,
          parentId: f2,
          type: 'rect',
          name: 'Transaction Card 2',
          x: 24,
          y: 416,
          width: 345,
          height: 72,
          fill: '#FFFFFF',
          opacity: 1,
          stroke: '#E2E8F0',
          strokeWidth: 1,
          cornerRadius: 14,
          visible: true,
          locked: false,
          text: 'Client Invoice #402 · +$1,250.00',
          fontSize: 14,
          fontWeight: 600,
          fontFamily: 'DM Sans',
          textAlign: 'left',
          textColor: '#10B981',
        },
        {
          id: 'n-home-bottom-nav',
          pageId: p1,
          parentId: f2,
          type: 'rect',
          name: 'Bottom Tab Bar (Sign Out)',
          x: 0,
          y: 784,
          width: 393,
          height: 68,
          fill: '#FFFFFF',
          opacity: 1,
          stroke: '#E2E8F0',
          strokeWidth: 1,
          cornerRadius: 0,
          visible: true,
          locked: false,
          text: 'Home   ·   Transfers   ·   Cards   ·   Sign Out',
          fontSize: 12,
          fontWeight: 600,
          fontFamily: 'DM Sans',
          textAlign: 'center',
          textColor: '#0F172A',
          prototypeTargetFrameId: f1,
          prototypeTransition: 'dissolve',
        },

        // Page 2: Design Tokens
        {
          id: 'frame-tokens',
          pageId: p2,
          parentId: null,
          type: 'frame',
          name: 'Brand Color & Type System',
          x: 100,
          y: 80,
          width: 760,
          height: 460,
          fill: '#FFFFFF',
          opacity: 1,
          stroke: '#CBD5E1',
          strokeWidth: 1,
          cornerRadius: 16,
          visible: true,
          locked: false,
          shadow: true,
          clipContent: true,
        },
        {
          id: 'tok-heading',
          pageId: p2,
          parentId: 'frame-tokens',
          type: 'text',
          name: 'System Title',
          x: 32,
          y: 32,
          width: 480,
          height: 36,
          fill: 'transparent',
          opacity: 1,
          stroke: 'transparent',
          strokeWidth: 0,
          cornerRadius: 0,
          visible: true,
          locked: false,
          text: 'Design System Tokens',
          fontSize: 24,
          fontWeight: 700,
          fontFamily: 'Plus Jakarta Sans',
          textAlign: 'left',
          textColor: '#0F172A',
        },
        {
          id: 'tok-c1',
          pageId: p2,
          parentId: 'frame-tokens',
          type: 'rect',
          name: 'Primary Blue #2563EB',
          x: 32,
          y: 96,
          width: 150,
          height: 110,
          fill: '#2563EB',
          opacity: 1,
          stroke: 'transparent',
          strokeWidth: 0,
          cornerRadius: 12,
          visible: true,
          locked: false,
          text: '#2563EB',
          fontSize: 13,
          fontWeight: 600,
          fontFamily: 'JetBrains Mono',
          textAlign: 'center',
          textColor: '#FFFFFF',
        },
        {
          id: 'tok-c2',
          pageId: p2,
          parentId: 'frame-tokens',
          type: 'rect',
          name: 'Slate Ink #0F172A',
          x: 204,
          y: 96,
          width: 150,
          height: 110,
          fill: '#0F172A',
          opacity: 1,
          stroke: 'transparent',
          strokeWidth: 0,
          cornerRadius: 12,
          visible: true,
          locked: false,
          text: '#0F172A',
          fontSize: 13,
          fontWeight: 600,
          fontFamily: 'JetBrains Mono',
          textAlign: 'center',
          textColor: '#FFFFFF',
        },
        {
          id: 'tok-c3',
          pageId: p2,
          parentId: 'frame-tokens',
          type: 'rect',
          name: 'Emerald #10B981',
          x: 376,
          y: 96,
          width: 150,
          height: 110,
          fill: '#10B981',
          opacity: 1,
          stroke: 'transparent',
          strokeWidth: 0,
          cornerRadius: 12,
          visible: true,
          locked: false,
          text: '#10B981',
          fontSize: 13,
          fontWeight: 600,
          fontFamily: 'JetBrains Mono',
          textAlign: 'center',
          textColor: '#FFFFFF',
        },
      ];

      return {
        id: 'doc-fintech-kit',
        title: 'KhmerPay Mobile UX/UI Kit',
        activePageId: p1,
        pages: [
          { id: p1, name: 'Page 1 · Mobile Flows' },
          { id: p2, name: 'Page 2 · Design Tokens' },
        ],
        nodes,
        updatedAt: Date.now(),
      };
    },
  },
  {
    id: 'saas-web-dashboard',
    name: 'SaaS Web Analytics Layout (Desktop)',
    subtitle: 'Clean 1080×680 web workspace wireframe with sidebar, KPI grid, and chart container.',
    build: () => {
      const p1 = 'page-web';
      const f1 = 'frame-saas';
      return {
        id: 'doc-saas-web',
        title: 'Analytics Web Workspace',
        activePageId: p1,
        pages: [{ id: p1, name: 'Desktop Dashboard' }],
        nodes: [
          {
            id: f1,
            pageId: p1,
            parentId: null,
            type: 'frame',
            name: 'Desktop · SaaS Console',
            x: 80,
            y: 70,
            width: 1080,
            height: 680,
            fill: '#F8FAFC',
            opacity: 1,
            stroke: '#CBD5E1',
            strokeWidth: 1,
            cornerRadius: 16,
            visible: true,
            locked: false,
            shadow: true,
            clipContent: true,
          },
          {
            id: 'web-sidebar',
            pageId: p1,
            parentId: f1,
            type: 'rect',
            name: 'Left Sidebar',
            x: 0,
            y: 0,
            width: 220,
            height: 680,
            fill: '#FFFFFF',
            opacity: 1,
            stroke: '#E2E8F0',
            strokeWidth: 1,
            cornerRadius: 0,
            visible: true,
            locked: false,
          },
          {
            id: 'web-logo',
            pageId: p1,
            parentId: f1,
            type: 'text',
            name: 'Brand Title',
            x: 24,
            y: 26,
            width: 160,
            height: 28,
            fill: 'transparent',
            opacity: 1,
            stroke: 'transparent',
            strokeWidth: 0,
            cornerRadius: 0,
            visible: true,
            locked: false,
            text: 'PulseMetrics',
            fontSize: 18,
            fontWeight: 700,
            fontFamily: 'Plus Jakarta Sans',
            textAlign: 'left',
            textColor: '#0F172A',
          },
          {
            id: 'web-kpi1',
            pageId: p1,
            parentId: f1,
            type: 'rect',
            name: 'KPI Card 1',
            x: 252,
            y: 84,
            width: 248,
            height: 118,
            fill: '#FFFFFF',
            opacity: 1,
            stroke: '#E2E8F0',
            strokeWidth: 1,
            cornerRadius: 12,
            visible: true,
            locked: false,
            text: 'Monthly Revenue · $48,200',
            fontSize: 15,
            fontWeight: 700,
            fontFamily: 'Plus Jakarta Sans',
            textAlign: 'center',
            textColor: '#0F172A',
          },
          {
            id: 'web-kpi2',
            pageId: p1,
            parentId: f1,
            type: 'rect',
            name: 'KPI Card 2',
            x: 522,
            y: 84,
            width: 248,
            height: 118,
            fill: '#FFFFFF',
            opacity: 1,
            stroke: '#E2E8F0',
            strokeWidth: 1,
            cornerRadius: 12,
            visible: true,
            locked: false,
            text: 'Active Users · 14,920',
            fontSize: 15,
            fontWeight: 700,
            fontFamily: 'Plus Jakarta Sans',
            textAlign: 'center',
            textColor: '#2563EB',
          },
          {
            id: 'web-kpi3',
            pageId: p1,
            parentId: f1,
            type: 'rect',
            name: 'KPI Card 3',
            x: 792,
            y: 84,
            width: 248,
            height: 118,
            fill: '#FFFFFF',
            opacity: 1,
            stroke: '#E2E8F0',
            strokeWidth: 1,
            cornerRadius: 12,
            visible: true,
            locked: false,
            text: 'Uptime · 99.98%',
            fontSize: 15,
            fontWeight: 700,
            fontFamily: 'Plus Jakarta Sans',
            textAlign: 'center',
            textColor: '#10B981',
          },
          {
            id: 'web-chart',
            pageId: p1,
            parentId: f1,
            type: 'rect',
            name: 'Primary Chart Panel',
            x: 252,
            y: 228,
            width: 788,
            height: 412,
            fill: '#FFFFFF',
            opacity: 1,
            stroke: '#E2E8F0',
            strokeWidth: 1,
            cornerRadius: 14,
            visible: true,
            locked: false,
            text: 'Revenue & Traffic Growth Surface',
            fontSize: 16,
            fontWeight: 600,
            fontFamily: 'DM Sans',
            textAlign: 'center',
            textColor: '#64748B',
          },
        ],
        updatedAt: Date.now(),
      };
    },
  },
  {
    id: 'blank-canvas',
    name: 'Blank Design File',
    subtitle: 'Empty canvas with a clean starter mobile frame.',
    build: () => ({
      id: 'doc-blank',
      title: 'Untitled UX/UI Design',
      activePageId: 'page-1',
      pages: [{ id: 'page-1', name: 'Page 1' }],
      nodes: [
        {
          id: 'frame-starter',
          pageId: 'page-1',
          parentId: null,
          type: 'frame',
          name: 'Mobile Frame 1',
          x: 160,
          y: 90,
          width: 393,
          height: 852,
          fill: '#FFFFFF',
          opacity: 1,
          stroke: '#CBD5E1',
          strokeWidth: 1,
          cornerRadius: 28,
          visible: true,
          locked: false,
          shadow: true,
          clipContent: true,
        },
      ],
      updatedAt: Date.now(),
    }),
  },
];

export function exportNodeToCss(node: DesignNode): string {
  const lines = [
    `/* ${node.name} */`,
    `.layer-${node.id.replace(/[^a-zA-Z0-9_-]/g, '')} {`,
    `  position: absolute;`,
    `  left: ${Math.round(node.x)}px;`,
    `  top: ${Math.round(node.y)}px;`,
    `  width: ${Math.round(node.width)}px;`,
    `  height: ${Math.round(node.height)}px;`,
  ];
  if (node.type !== 'text' && node.fill !== 'transparent') {
    lines.push(`  background: ${node.fill};`);
  }
  if (node.strokeWidth > 0 && node.stroke !== 'transparent') {
    lines.push(`  border: ${node.strokeWidth}px solid ${node.stroke};`);
  }
  if (node.cornerRadius > 0) {
    lines.push(`  border-radius: ${node.type === 'ellipse' ? '9999px' : `${node.cornerRadius}px`};`);
  }
  if (node.opacity < 1) {
    lines.push(`  opacity: ${node.opacity.toFixed(2)};`);
  }
  if (node.shadow) {
    lines.push(`  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.10);`);
  }
  if (node.text) {
    lines.push(`  color: ${node.textColor || '#0F172A'};`);
    lines.push(`  font-family: '${node.fontFamily || 'Plus Jakarta Sans'}', sans-serif;`);
    lines.push(`  font-size: ${node.fontSize || 14}px;`);
    lines.push(`  font-weight: ${node.fontWeight || 500};`);
    lines.push(`  text-align: ${node.textAlign || 'left'};`);
  }
  lines.push('}');
  return lines.join('\n');
}

export function exportFrameToHtml(frame: DesignNode, allNodes: DesignNode[]): string {
  const children = allNodes.filter((n) => n.parentId === frame.id && n.visible);
  const childHtml = children
    .map((c) => {
      const style = [
        `position:absolute`,
        `left:${Math.round(c.x)}px`,
        `top:${Math.round(c.y)}px`,
        `width:${Math.round(c.width)}px`,
        `height:${Math.round(c.height)}px`,
        c.type !== 'text' && c.fill !== 'transparent' ? `background:${c.fill}` : '',
        c.strokeWidth > 0 && c.stroke !== 'transparent'
          ? `border:${c.strokeWidth}px solid ${c.stroke}`
          : '',
        c.cornerRadius > 0
          ? `border-radius:${c.type === 'ellipse' ? '9999px' : `${c.cornerRadius}px`}`
          : '',
        `opacity:${c.opacity}`,
        c.shadow ? `box-shadow:0 10px 26px rgba(15,23,42,0.10)` : '',
        `display:flex`,
        `align-items:center`,
        c.textAlign === 'center'
          ? `justify-content:center`
          : c.textAlign === 'right'
          ? `justify-content:flex-end`
          : `justify-content:flex-start`,
        c.type === 'rect' || c.type === 'ellipse' ? `padding:0 14px` : '',
        `color:${c.textColor || '#0F172A'}`,
        `font-family:'${c.fontFamily || 'Plus Jakarta Sans'}',sans-serif`,
        `font-size:${c.fontSize || 14}px`,
        `font-weight:${c.fontWeight || 500}`,
      ]
        .filter(Boolean)
        .join(';');
      const safeText = (c.text || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      return `  <div style="${style}">${safeText}</div>`;
    })
    .join('\n');

  return `<div style="position:relative;width:${Math.round(frame.width)}px;height:${Math.round(frame.height)}px;background:${frame.fill};border-radius:${frame.cornerRadius}px;overflow:${frame.clipContent ? 'hidden' : 'visible'};border:${frame.strokeWidth}px solid ${frame.stroke};margin:24px auto;box-shadow:0 18px 40px rgba(15,23,42,0.14);">\n${childHtml}\n</div>`;
}

export function exportNodeToFlutter(node: DesignNode): string {
  const hex = (c: string) => {
    const clean = c.replace('#', '').toUpperCase();
    if (clean.length === 6) return `Color(0xFF${clean})`;
    return 'Colors.transparent';
  };
  if (node.type === 'text') {
    return `Text(\n  '${(node.text || '').replace(/'/g, "\\'")}',\n  style: TextStyle(\n    fontSize: ${node.fontSize || 14},\n    fontWeight: FontWeight.w${node.fontWeight || 500},\n    color: ${hex(node.textColor || '#0F172A')},\n  ),\n)`;
  }
  return `Container(\n  width: ${Math.round(node.width)},\n  height: ${Math.round(node.height)},\n  decoration: BoxDecoration(\n    color: ${hex(node.fill)},\n    borderRadius: BorderRadius.circular(${node.type === 'ellipse' ? 999 : node.cornerRadius}),\n    ${node.strokeWidth > 0 ? `border: Border.all(color: ${hex(node.stroke)}, width: ${node.strokeWidth}),\n` : ''}  ),\n  ${node.text ? `alignment: Alignment.center,\n  child: Text('${node.text.replace(/'/g, "\\'")}', style: TextStyle(color: ${hex(node.textColor || '#0F172A')}, fontWeight: FontWeight.w${node.fontWeight || 600})),\n` : ''})`;
}

export function exportFrameToStandaloneHtml(frame: DesignNode, allNodes: DesignNode[]): string {
  const fragment = exportFrameToHtml(frame, allNodes);
  const safeTitle = (frame.name || 'UX/UI Design')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${safeTitle}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&family=Noto+Sans+Khmer:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 24px;
      background: #EEF2F6;
      font-family: 'Plus Jakarta Sans', 'Noto Sans Khmer', sans-serif;
    }
  </style>
</head>
<body>
${fragment}
</body>
</html>`;
}

function escapeXml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderSvgNode(c: DesignNode, offsetX = 0, offsetY = 0): string {
  const x = c.x - offsetX;
  const y = c.y - offsetY;
  const w = Math.max(4, c.width);
  const h = Math.max(4, c.height);
  const filterAttr = c.shadow ? ' filter="url(#cma-shadow)"' : '';
  const rotTransform = c.rotation
    ? ` rotate(${c.rotation} ${x + w / 2} ${y + h / 2})`
    : '';
  const groupOpen = `<g opacity="${c.opacity}"${rotTransform ? ` transform="${rotTransform.trim()}"` : ''}>`;

  if (c.type === 'line') {
    const strokeW = Math.max(1, c.strokeWidth || 2);
    const strokeColor =
      c.stroke && c.stroke !== 'transparent' ? c.stroke : '#0F172A';
    return `${groupOpen}<line x1="${x}" y1="${y + h / 2}" x2="${x + w}" y2="${y + h / 2}" stroke="${escapeXml(strokeColor)}" stroke-width="${strokeW}" stroke-linecap="round" /></g>`;
  }

  const fillVal =
    c.type === 'text' || c.fill === 'transparent' ? 'none' : escapeXml(c.fill);
  const strokeVal =
    c.strokeWidth > 0 && c.stroke && c.stroke !== 'transparent'
      ? escapeXml(c.stroke)
      : 'none';
  const strokeW = strokeVal === 'none' ? 0 : c.strokeWidth;

  let shape = '';
  if (c.type === 'ellipse') {
    shape = `<ellipse cx="${x + w / 2}" cy="${y + h / 2}" rx="${w / 2}" ry="${h / 2}" fill="${fillVal}" stroke="${strokeVal}" stroke-width="${strokeW}"${filterAttr} />`;
  } else if (c.type === 'rect' || c.type === 'frame') {
    const rx = Math.min(c.cornerRadius || 0, Math.min(w, h) / 2);
    shape = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fillVal}" stroke="${strokeVal}" stroke-width="${strokeW}"${filterAttr} />`;
  }

  let txt = '';
  if (c.text) {
    const fontSize = c.fontSize || 14;
    const fontWeight = c.fontWeight || 500;
    const fontFamily = `${c.fontFamily || 'Plus Jakarta Sans'}, 'Noto Sans Khmer', sans-serif`;
    const anchor =
      c.textAlign === 'center' ? 'middle' : c.textAlign === 'right' ? 'end' : 'start';
    const tx =
      c.textAlign === 'center'
        ? x + w / 2
        : c.textAlign === 'right'
        ? x + w - 14
        : x + (c.type === 'text' ? 0 : 14);
    const lines = c.text.split('\n');
    const lineHeightPx = fontSize * (c.lineHeight || 1.35);
    const firstY =
      y +
      h / 2 -
      ((lines.length - 1) * lineHeightPx) / 2 +
      fontSize * 0.35;

    const tspans = lines
      .map((line, i) => {
        const dy = i === 0 ? 0 : lineHeightPx;
        return `<tspan x="${tx}"${i > 0 ? ` dy="${dy}"` : ''}>${escapeXml(line)}</tspan>`;
      })
      .join('');

    txt = `<text x="${tx}" y="${firstY}" text-anchor="${anchor}" fill="${escapeXml(c.textColor || '#0F172A')}" font-family="${escapeXml(fontFamily)}" font-size="${fontSize}" font-weight="${fontWeight}">${tspans}</text>`;
  }

  return `${groupOpen}${shape}${txt}</g>`;
}

export function exportNodeToSvg(node: DesignNode): string {
  const w = Math.max(8, Math.round(node.width));
  const h = Math.max(8, Math.round(node.height));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <filter id="cma-shadow" x="-15%" y="-15%" width="140%" height="140%">
      <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#0F172A" flood-opacity="0.12" />
    </filter>
  </defs>
  ${renderSvgNode(node, node.x, node.y)}
</svg>`;
}

export function exportFrameToSvg(frame: DesignNode, allNodes: DesignNode[]): string {
  const children = allNodes.filter((n) => n.parentId === frame.id && n.visible);
  const w = Math.max(8, Math.round(frame.width));
  const h = Math.max(8, Math.round(frame.height));
  const rx = Math.min(frame.cornerRadius || 0, Math.min(w, h) / 2);
  const els = children.map((c) => renderSvgNode(c, 0, 0)).join('\n    ');
  const frameFill = frame.fill === 'transparent' ? 'none' : escapeXml(frame.fill);
  const frameStroke =
    frame.strokeWidth > 0 && frame.stroke !== 'transparent'
      ? escapeXml(frame.stroke)
      : 'none';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <clipPath id="cma-frame-clip">
      <rect x="0" y="0" width="${w}" height="${h}" rx="${rx}" />
    </clipPath>
    <filter id="cma-shadow" x="-15%" y="-15%" width="140%" height="140%">
      <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#0F172A" flood-opacity="0.12" />
    </filter>
  </defs>
  <rect x="0" y="0" width="${w}" height="${h}" rx="${rx}" fill="${frameFill}" stroke="${frameStroke}" stroke-width="${frameStroke === 'none' ? 0 : frame.strokeWidth}" />
  <g${frame.clipContent ? ' clip-path="url(#cma-frame-clip)"' : ''}>
    ${els}
  </g>
</svg>`;
}

