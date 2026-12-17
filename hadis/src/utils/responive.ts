
import { useWindowDimensions } from "react-native";

export function useResponsive() {
    const { width, height } = useWindowDimensions();

    const isLandscape = width > height;
    const shortestSide = Math.min(width, height);

    // Phone breakpoints
    const isSmallPhone = width <= 360;
    const isMediumPhone = width > 360 && width <= 420;
    const isLargePhone = width > 420 && width < 600;

    // Device category
    const isPhone = shortestSide < 600;
    const isTablet = shortestSide >= 600 && width < 1280;
    const isDesktopOrLargeTablet = width >= 1279;

    return {
        width,
        height,
        isLandscape,
        isSmallPhone,
        isMediumPhone,
        isLargePhone,
        isPhone,
        isTablet,
        isDesktopOrLargeTablet,
    };
}
