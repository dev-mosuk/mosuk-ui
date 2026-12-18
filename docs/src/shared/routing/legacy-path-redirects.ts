export type LegacyPathRedirect = {
  source: string;
  destination: string;
};

/** Legacy kebab / case-only paths → current PascalCase app routes.
 *  Applied in proxy.ts with exact pathname match (next.config redirects are case-insensitive and loop).
 */
export const LEGACY_PATH_REDIRECTS: LegacyPathRedirect[] = [
  {
    "source": "/blocks/hero-sheet",
    "destination": "/blocks/HeroSheet"
  },
  {
    "source": "/blocks/tbank-terminal",
    "destination": "/blocks/TBankTerminal"
  },
  {
    "source": "/blocks/TbankTerminal",
    "destination": "/blocks/TBankTerminal"
  },
  {
    "source": "/components/progress-circle",
    "destination": "/components/ProgressCircle"
  },
  {
    "source": "/components/tabs",
    "destination": "/components/Tabs"
  },
  {
    "source": "/components/hint",
    "destination": "/components/Hint"
  },
  {
    "source": "/components/drawer",
    "destination": "/components/Drawer"
  },
  {
    "source": "/components/video",
    "destination": "/components/Video"
  },
  {
    "source": "/components/tooltip",
    "destination": "/components/Tooltip"
  },
  {
    "source": "/components/composed-chart",
    "destination": "/components/ComposedChart"
  },
  {
    "source": "/components/input-otp",
    "destination": "/components/InputOtp"
  },
  {
    "source": "/components/scroll-shadow",
    "destination": "/components/ScrollShadow"
  },
  {
    "source": "/components/swiper",
    "destination": "/components/Swiper"
  },
  {
    "source": "/components/section",
    "destination": "/components/Section"
  },
  {
    "source": "/components/specifications",
    "destination": "/components/Specifications"
  },
  {
    "source": "/components/calendar",
    "destination": "/components/Calendar"
  },
  {
    "source": "/components/card",
    "destination": "/components/Card"
  },
  {
    "source": "/components/chart-tooltip",
    "destination": "/components/ChartTooltip"
  },
  {
    "source": "/components/navigation-menu",
    "destination": "/components/NavigationMenu"
  },
  {
    "source": "/components/empty",
    "destination": "/components/Empty"
  },
  {
    "source": "/components/chat",
    "destination": "/components/Chat"
  },
  {
    "source": "/components/color-swatch-picker",
    "destination": "/components/ColorSwatchPicker"
  },
  {
    "source": "/components/time-picker",
    "destination": "/components/TimePicker"
  },
  {
    "source": "/components/file",
    "destination": "/components/File"
  },
  {
    "source": "/components/slider-cell",
    "destination": "/components/SliderCell"
  },
  {
    "source": "/components/accordion",
    "destination": "/components/Accordion"
  },
  {
    "source": "/components/markdown",
    "destination": "/components/Markdown"
  },
  {
    "source": "/components/skeleton",
    "destination": "/components/Skeleton"
  },
  {
    "source": "/components/separator",
    "destination": "/components/Separator"
  },
  {
    "source": "/components/progress-bar",
    "destination": "/components/ProgressBar"
  },
  {
    "source": "/components/toast",
    "destination": "/components/Toast"
  },
  {
    "source": "/components/chip",
    "destination": "/components/Chip"
  },
  {
    "source": "/components/segment",
    "destination": "/components/Segment"
  },
  {
    "source": "/components/pie-chart",
    "destination": "/components/PieChart"
  },
  {
    "source": "/components/multi-select",
    "destination": "/components/MultiSelect"
  },
  {
    "source": "/components/checkbox",
    "destination": "/components/Checkbox"
  },
  {
    "source": "/components/code",
    "destination": "/components/Code"
  },
  {
    "source": "/components/observer",
    "destination": "/components/Observer"
  },
  {
    "source": "/components/slider",
    "destination": "/components/Slider"
  },
  {
    "source": "/components/bar-chart",
    "destination": "/components/BarChart"
  },
  {
    "source": "/components/stepper",
    "destination": "/components/Stepper"
  },
  {
    "source": "/components/text-editor",
    "destination": "/components/TextEditor"
  },
  {
    "source": "/components/image",
    "destination": "/components/Image"
  },
  {
    "source": "/components/color-slider",
    "destination": "/components/ColorSlider"
  },
  {
    "source": "/components/context-menu",
    "destination": "/components/ContextMenu"
  },
  {
    "source": "/components/toggle",
    "destination": "/components/Toggle"
  },
  {
    "source": "/components/chart-legend",
    "destination": "/components/ChartLegend"
  },
  {
    "source": "/components/popover",
    "destination": "/components/Popover"
  },
  {
    "source": "/components/input-group",
    "destination": "/components/InputGroup"
  },
  {
    "source": "/components/action",
    "destination": "/components/Action"
  },
  {
    "source": "/components/radar-chart",
    "destination": "/components/RadarChart"
  },
  {
    "source": "/components/textarea",
    "destination": "/components/Textarea"
  },
  {
    "source": "/components/link",
    "destination": "/components/Link"
  },
  {
    "source": "/components/table",
    "destination": "/components/Table"
  },
  {
    "source": "/components/radial-chart",
    "destination": "/components/RadialChart"
  },
  {
    "source": "/components/kanban",
    "destination": "/components/Kanban"
  },
  {
    "source": "/components/avatar",
    "destination": "/components/Avatar"
  },
  {
    "source": "/components/fieldset",
    "destination": "/components/Fieldset"
  },
  {
    "source": "/components/typography",
    "destination": "/components/Typography"
  },
  {
    "source": "/components/area-chart",
    "destination": "/components/AreaChart"
  },
  {
    "source": "/components/color-area",
    "destination": "/components/ColorArea"
  },
  {
    "source": "/components/switch",
    "destination": "/components/Switch"
  },
  {
    "source": "/components/line-chart",
    "destination": "/components/LineChart"
  },
  {
    "source": "/components/avatar-group",
    "destination": "/components/AvatarGroup"
  },
  {
    "source": "/components/list-box",
    "destination": "/components/ListBox"
  },
  {
    "source": "/components/color-field",
    "destination": "/components/ColorField"
  },
  {
    "source": "/components/color-swatch",
    "destination": "/components/ColorSwatch"
  },
  {
    "source": "/components/counter",
    "destination": "/components/Counter"
  },
  {
    "source": "/components/article",
    "destination": "/components/Article"
  },
  {
    "source": "/components/button-actions",
    "destination": "/components/ButtonActions"
  },
  {
    "source": "/components/color-picker",
    "destination": "/components/ColorPicker"
  },
  {
    "source": "/components/breadcrumbs",
    "destination": "/components/Breadcrumbs"
  },
  {
    "source": "/components/keyboard",
    "destination": "/components/Keyboard"
  },
  {
    "source": "/components/upload",
    "destination": "/components/Upload"
  },
  {
    "source": "/components/virtualizer",
    "destination": "/components/Virtualizer"
  },
  {
    "source": "/components/button-group",
    "destination": "/components/ButtonGroup"
  },
  {
    "source": "/components/sortable",
    "destination": "/components/Sortable"
  },
  {
    "source": "/components/badge",
    "destination": "/components/Badge"
  },
  {
    "source": "/blocks/yandex-map",
    "destination": "/blocks/YandexMap"
  },
  {
    "source": "/hooks/storage-cookie",
    "destination": "/hooks/StorageCookie"
  },
  {
    "source": "/hooks/toasts",
    "destination": "/hooks/Toasts"
  },
  {
    "source": "/hooks/screen-size",
    "destination": "/hooks/ScreenSize"
  },
  {
    "source": "/hooks/theme",
    "destination": "/hooks/Theme"
  },
  {
    "source": "/hooks/container-size",
    "destination": "/hooks/ContainerSize"
  },
  {
    "source": "/hooks/storage-local",
    "destination": "/hooks/StorageLocal"
  },
  {
    "source": "/providers/toasts",
    "destination": "/providers/Toasts"
  },
  {
    "source": "/providers/theme",
    "destination": "/providers/Theme"
  },
  {
    "source": "/providers/yandex-metrika",
    "destination": "/providers/YandexMetrika"
  },
  {
    "source": "/providers/tbank",
    "destination": "/providers/Tbank"
  },
  {
    "source": "/providers/yandex-map",
    "destination": "/providers/YandexMap"
  },
  {
    "source": "/services/storage-cookie",
    "destination": "/services/StorageCookie"
  },
  {
    "source": "/services/toasts",
    "destination": "/services/Toasts"
  },
  {
    "source": "/services/storage-local",
    "destination": "/services/StorageLocal"
  },
  {
    "source": "/layout/resizable",
    "destination": "/layout/Resizable"
  }
];

export const LEGACY_PATH_REDIRECT_BY_SOURCE: ReadonlyMap<string, string> = new Map(
  LEGACY_PATH_REDIRECTS.map(({ source, destination }) => [source, destination]),
);
