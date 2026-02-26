/**
 * 判断当前设备类型
 */

export const isPhone = () => window.innerWidth < 768;

export const isPad = () => 768 <= window.innerWidth && window.innerWidth < 1184;

export const isPc = () => window.innerWidth >= 1184;