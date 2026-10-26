import { useEffect, useRef } from "react";
import gsap from "gsap";
import { CustomEase, CustomWiggle } from "gsap/all";
import "./style.css";

gsap.registerPlugin(CustomEase, CustomWiggle);

function MagneticButton({
    children = "Get Started",
    className = "",
    strength = 0.4,
    wiggle = true,
    href = "#",
    ...props
}) {

    const zoneRef = useRef(null);
    const buttonRef = useRef(null);

    useEffect(() => {
        const zone = zoneRef.current;
        const button = buttonRef.current;

        if (!zone || !button) return;

        const wiggleTween = wiggle
            ? gsap.to(button, {
                rotation: 8,
                duration: 1.5,
                repeat: -1,
                ease: "wiggle({wiggles:8,type:easeOut})"
            })
            : null;

        const handleMouseMove = (event) => {
            const rect = zone.getBoundingClientRect();

            const x = gsap.utils.mapRange(
                rect.left,
                rect.right,
                -rect.width / 2,
                rect.width / 2,
                event.clientX
            );

            const y = gsap.utils.mapRange(
                rect.top,
                rect.bottom,
                -rect.height / 2,
                rect.height / 2,
                event.clientY
            );

            gsap.to(button, {
                x: x * strength,
                y: y * strength,
                duration: 0.4,
                ease: "power2.out",
                overwrite: "auto",
            });
        };

        const handleMouseLeave = () => {
            gsap.to(button, {
                x: 0,
                y: 0,
                duration: 0.7,
                ease: "elastic.out(1, 0.4)",
                overwrite: "auto",
            });
        };

        zone.addEventListener("mousemove", handleMouseMove);
        zone.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            zone.removeEventListener("mousemove", handleMouseMove);
            zone.removeEventListener("mouseleave", handleMouseLeave);

            wiggleTween?.kill();
            gsap.killTweensOf(button);
        };
    }, [strength, wiggle]);

    return (
        <div ref={zoneRef} className="magnetic-zone">
            <a
                ref={buttonRef}
                href={href}
                className={`magnetic-button ${className}`}
                {...props}
            >
                {children}
            </a>
        </div>
    );
}

export default MagneticButton;