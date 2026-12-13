"use client";

import { IoMdArrowRoundUp } from "react-icons/io";
import useScroll from "@/hooks/use-scroll";
import { isTouchDevice } from "@/utils/is-touch-device";

export default function ScrollUpButton() {
	const { show, buttonRef } = useScroll();

	return (
		<button
			type="button"
			ref={buttonRef}
			tabIndex={show ? 0 : -1}
			aria-hidden={!show}
			className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-red-500 text-2xl text-white transition-[opacity,transform,visibility] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:translate-y-0 md:bottom-20 md:right-20 md:text-3xl ${
				show
					? "visible translate-y-0 opacity-70"
					: "pointer-events-none invisible translate-y-2 opacity-0"
			} ${!isTouchDevice() && "hover:scale-110 hover:opacity-100"}`}
		>
			<IoMdArrowRoundUp />
		</button>
	);
}
