import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,js,jsx,mdx}"],
  theme: {
    extend: {
      colors: {
        adminTopbar: {
          bg: "color-mix(in oklab, var(--background) 80%, transparent)",
          border: "var(--border)",
          iconDefault: "var(--muted-foreground)",
          iconHover: "var(--foreground)",
          buttonHoverBg: "var(--accent)",
          buttonActiveBg: "color-mix(in oklab, var(--accent) 85%, transparent)",
          dropdownBg: "var(--popover)",
          dropdownBorder: "var(--border)",
          dropdownItemHover: "color-mix(in oklab, var(--accent) 50%, transparent)",
          badgeBg: "var(--destructive)",
          badgeText: "var(--destructive-foreground)",
          searchBg: "color-mix(in oklab, var(--muted) 40%, transparent)",
          searchBgHover: "color-mix(in oklab, var(--muted) 60%, transparent)",
          searchBorder: "var(--input)",
          searchText: "color-mix(in oklab, var(--muted-foreground) 50%, transparent)",
          searchPlaceholder: "color-mix(in oklab, var(--muted-foreground) 60%, transparent)",
          searchRing: "var(--ring)",
          searchKbdBg: "var(--muted)",
          divider: "var(--border)",
          userBg: "color-mix(in oklab, var(--primary) 10%, transparent)",
          userBgHover: "color-mix(in oklab, var(--primary) 20%, transparent)",
          userText: "var(--primary)",
        },
        adminMenu: {
          bg: "var(--sidebar)",
          bgHover: "color-mix(in oklab, var(--sidebar-accent) 70%, transparent)",
          bgActive: "var(--sidebar-accent)",
          text: "var(--sidebar-foreground)",
          textHover: "var(--sidebar-foreground)",
          textActive: "var(--sidebar-foreground)",
          icon: "var(--sidebar-foreground)",
          iconActive: "var(--sidebar-foreground)",
          divider: "var(--sidebar-border)",
          sectionTitle: "color-mix(in oklab, var(--sidebar-foreground) 30%, transparent)",
          activeIndicator: "var(--sidebar-primary)",
          badgeBg: "color-mix(in oklab, var(--primary) 15%, transparent)",
          badgeBgActive: "color-mix(in oklab, var(--primary) 24%, transparent)",
          badgeText: "var(--primary)",
        },
        charts: {
          series: {
            1: "var(--chart-1)",
            2: "var(--chart-2)",
            3: "var(--chart-3)",
            4: "var(--chart-4)",
            5: "var(--chart-5)",
            6: "var(--success)",
          },
          success: "var(--success)",
          danger: "var(--destructive)",
          warning: "var(--warning)",
          info: "var(--chart-2)",
          grid: "color-mix(in oklab, var(--border) 65%, transparent)",
          axisLine: "color-mix(in oklab, var(--border) 90%, transparent)",
          axisLabel: "var(--foreground)",
          tickLabel: "var(--muted-foreground)",
          tooltipBg: "var(--popover)",
          tooltipFg: "var(--popover-foreground)",
          tooltipBorder: "var(--border)",
          legendFg: "var(--muted-foreground)",
        },
        ui: {
          // activeTheme: light
          background: "var(--background)",
          foreground: "var(--foreground)",
          border: "var(--border)",
          ring: "var(--ring)",
          card: {
            DEFAULT: "var(--card)",
            foreground: "var(--card-foreground)",
            header: "color-mix(in oklab, var(--card) 90%, var(--background))",
            muted: "color-mix(in oklab, var(--card) 86%, var(--muted))",
            interactive:
              "color-mix(in oklab, var(--accent) 42%, transparent)",
          },
          primary: {
            DEFAULT: "var(--primary)",
            foreground: "var(--primary-foreground)",
          },
          secondary: {
            DEFAULT: "var(--secondary)",
            foreground: "var(--secondary-foreground)",
          },
          accent: {
            DEFAULT: "var(--accent)",
            foreground: "var(--accent-foreground)",
          },
          muted: {
            DEFAULT: "var(--muted)",
            foreground: "var(--muted-foreground)",
          },
          input: {
            DEFAULT: "var(--input)",
            foreground: "var(--foreground)",
            placeholder: "var(--muted-foreground)",
          },
          success: {
            DEFAULT: "var(--success)",
            foreground: "var(--success-foreground)",
          },
          warning: {
            DEFAULT: "var(--warning)",
            foreground: "var(--warning-foreground)",
          },
          destructive: {
            DEFAULT: "var(--destructive)",
            foreground: "var(--destructive-foreground)",
          },
          breadcrumb: {
            link: "var(--muted-foreground)",
            active: "var(--foreground)",
            separator: "color-mix(in oklab, var(--muted-foreground) 75%, transparent)",
          },
          table: {
            header: "color-mix(in oklab, var(--muted) 70%, var(--background))",
            rowHover:
              "color-mix(in oklab, var(--accent) 55%, transparent)",
            stripe:
              "color-mix(in oklab, var(--muted) 35%, transparent)",
          },
          overlay: {
            DEFAULT: "color-mix(in oklab, var(--foreground) 38%, transparent)",
            panel: "var(--card)",
          },
          shell: {
            soft: "color-mix(in oklab, var(--border) 60%, transparent)",
          },
        },
      },
      borderRadius: {
        chartTooltip: "0.5rem",
        uiSm: "calc(var(--radius) - 4px)",
        uiMd: "calc(var(--radius) - 2px)",
        uiLg: "var(--radius)",
        uiXl: "calc(var(--radius) + 4px)",
        uiFull: "9999px",
      },
      boxShadow: {
        adminTopbar: "0 0 0 0 transparent",
        adminTopbarDropdown: "0 20px 45px -24px rgb(15 23 42 / 0.3)",
        chartTooltip:
          "0 20px 25px -5px rgb(15 23 42 / 0.1), 0 8px 10px -6px rgb(15 23 42 / 0.1)",
        uiXs: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        uiSm: "0 1px 2px 0 rgb(0 0 0 / 0.08)",
        uiCard: "0 1px 2px 0 rgb(16 24 40 / 0.06)",
        uiCardHover: "0 12px 30px -18px rgb(15 23 42 / 0.28)",
        uiOverlay: "0 22px 60px -24px rgb(15 23 42 / 0.45)",
        uiDropdown: "0 20px 45px -24px rgb(15 23 42 / 0.3)",
        uiFocus: "0 0 0 3px color-mix(in oklab, var(--ring) 50%, transparent)",
        uiFocusError:
          "0 0 0 3px color-mix(in oklab, var(--destructive) 20%, transparent)",
      },
      spacing: {
        adminTopbarHeight: "64px",
        adminTopbarButton: "32px",
        adminTopbarPaddingX: "16px",
        adminTopbarGap: "12px",
        adminTopbarDropdownItemPad: "16px",
        adminMenuFull: "260px",
        adminMenuMini: "68px",
        adminMenuItemH: "40px",
        adminMenuItemPx: "12px",
        adminMenuIconGap: "12px",
        adminMenuChildIndent: "36px",
        adminMenuSectionGap: "12px",
        uiCard: "20px",
        uiSection: "24px",
        uiPanel: "16px",
      },
      fontSize: {
        adminTopbarItem: ["14px", { lineHeight: "20px", fontWeight: "500" }],
        adminTopbarUserName: ["14px", { lineHeight: "20px", fontWeight: "500" }],
        adminTopbarUserRole: ["12px", { lineHeight: "16px", fontWeight: "400" }],
        adminTopbarSectionTitle: ["14px", { lineHeight: "20px", fontWeight: "600" }],
        adminMenuLabel: ["14px", { lineHeight: "20px", fontWeight: "500" }],
        adminMenuSection: ["10px", { lineHeight: "16px", fontWeight: "600", letterSpacing: "0.16em" }],
        ui2xs: ["9px", { lineHeight: "1rem" }],
        uiXs: ["10px", { lineHeight: "1rem" }],
      },
      transitionDuration: {
        adminTopbar: "150ms",
        adminMenu: "300ms",
        adminMenuFast: "200ms",
        chartEnter: "500ms",
        ui: "150ms",
      },
      transitionTimingFunction: {
        adminTopbar: "cubic-bezier(0.4, 0, 0.2, 1)",
        adminMenu: "cubic-bezier(0.4, 0, 0.2, 1)",
        chartEnter: "cubic-bezier(0.4, 0, 0.2, 1)",
        ui: "cubic-bezier(0.2, 0.8, 0.2, 1)",
      },
      zIndex: {
        adminTopbar: "30",
        adminTopbarDropdown: "50",
        adminMenu: "40",
        adminMenuOverlay: "30",
        uiOverlay: "50",
        uiPopover: "55",
      },
      keyframes: {
        chartFadeIn: {
          from: { opacity: "0", transform: "translateY(6px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        uiOverlayShow: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        uiContentShow: {
          from: { opacity: "0", transform: "translate(-50%, calc(-50% + 12px)) scale(0.98)" },
          to: { opacity: "1", transform: "translate(-50%, -50%) scale(1)" },
        },
        uiDrawerRightIn: {
          from: { opacity: "0", transform: "translateX(16px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        uiDrawerLeftIn: {
          from: { opacity: "0", transform: "translateX(-16px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        uiDropdownIn: {
          from: { opacity: "0", transform: "translateY(-6px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        chartFadeIn:
          "chartFadeIn 500ms cubic-bezier(0.4, 0, 0.2, 1)",
        uiOverlayShow: "uiOverlayShow 180ms cubic-bezier(0.2, 0.8, 0.2, 1)",
        uiContentShow: "uiContentShow 200ms cubic-bezier(0.2, 0.8, 0.2, 1)",
        uiDrawerRightIn:
          "uiDrawerRightIn 220ms cubic-bezier(0.2, 0.8, 0.2, 1)",
        uiDrawerLeftIn:
          "uiDrawerLeftIn 220ms cubic-bezier(0.2, 0.8, 0.2, 1)",
        uiDropdownIn: "uiDropdownIn 160ms cubic-bezier(0.2, 0.8, 0.2, 1)",
      },
      width: {
        adminTopbarSearch: "288px",
        adminTopbarDropdownNotifications: "320px",
        adminTopbarDropdownUser: "192px",
      },
      height: {
        adminTopbarSearchHeight: "36px",
      },
    },
  },
};

export default config;
