import { CustomizedColors } from "@/hooks/useColors";
import rpx from "@/utils/rpx";

/**
 * 字号整体倍率（车机可调）
 *
 * 这里的字号本来就是 rpx：按「屏幕短边 / 750」缩放。车机横屏时短边是 1080，
 * 所以 rpx(28) 在车机上已经比手机大约 2 倍，默认不要再放大。
 * 若实际观感仍偏小，改成 1.1 ~ 1.2 即可；保持 1 则与上游完全一致。
 */
const CAR_FONT_SCALE = 1;

const carFont = (size: number) => Math.round(rpx(size) * CAR_FONT_SCALE);

const fontSizeConst = {
    /** 标签 */
    tag: carFont(20),
    /** 描述文本等字体 */
    description: carFont(22),
    /** 副标题 */
    subTitle: carFont(26),
    /** 正文字体 */
    content: carFont(28),
    /** 标题字体 */
    title: carFont(32),
    /** appbar的字体 */
    appbar: carFont(36),
};

const fontWeightConst = {
    regular: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
    bolder: "800",
} as const;

const iconSizeConst = {
    small: rpx(30),
    light: rpx(36),
    normal: rpx(42),
    big: rpx(60),
    large: rpx(72),
};

type ColorKey = "normal" | "secondary" | "highlight" | "primary";
const colorMap: Record<ColorKey, keyof CustomizedColors> = {
    normal: "text",
    secondary: "textSecondary",
    highlight: "textHighlight",
    primary: "primary",
} as const;

export { fontSizeConst, fontWeightConst, iconSizeConst, colorMap };
export type { ColorKey };
