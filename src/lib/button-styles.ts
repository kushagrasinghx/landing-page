// Shared Tailwind utility strings for the button component, matching the
// reference app's shadcn Button (variant="primary" / "gray").
export const BTN_BASE =
	"inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-body font-semibold leading-none border border-white/5 transition-[background,transform,box-shadow] duration-200 hover:-translate-y-px";

export const BTN_PRIMARY =
	'bg-[linear-gradient(180deg,#432348,#2e1631)] text-white shadow-[0_4px_20px_rgba(58,32,63,0.3),inset_0_1px_1px_rgba(255,255,255,0.1)] hover:bg-[linear-gradient(180deg,#4e2a54,#361b3a)]';

export const BTN_GRAY =
	'bg-[linear-gradient(180deg,#2d2d2d,#1a1a1a)] text-white shadow-[0_4px_20px_rgba(0,0,0,0.25),inset_0_1px_1px_rgba(255,255,255,0.1)] hover:bg-[linear-gradient(180deg,#3d3d3d,#242424)]';

export const BTN_SM = 'h-10 px-6 text-sm';
export const BTN_LG = 'h-[60px] px-[30px] text-lg';
