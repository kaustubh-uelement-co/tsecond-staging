import Marquee from "react-fast-marquee";
import Image from "next/image";

const testimonials = [
    {
        id: 1,
        name: "Jeff Goodman",
        designation: "VP (Product Management) - RED Digital Cinema",
        image:"/publicOPT/director.webp",
        text: "BRYCK's integration with RED Connect streamlines workflows and enables high-resolution, high-framerate multicamera, line-to-tape volumetric projects.",
        logo: "/logosOPT/red.webp",
    },
    {
        id: 2,
        name: "Hayden Shea",
        designation: "Sr. Manager (Supply Chain) - Boeing",
        image:"/publicOPT/director.webp",
        text: "Data is obviously critical to how companies operate today and we can differentiate several products by accelerating our access to data from edge environments",
        logo: "/logosOPT/boeing.webp",
    },
    {
        id: 3,
        name: "Michael Lohnert",
        designation: "Partner - AEI HorizonX",
        image:"/publicOPT/director.webp",
        text: "The velocity at which BRYCK gets all data into the hands of customers will change industries. I'm excited that AEI HorizonX is going to be along for the ride",
        logo: "/logosOPT/horizon.webp",
    },
    {
        id: 4,
        name: "David Waters",
        designation: "Managing Director - Picture Shop",
        image:"/publicOPT/director.webp",
        text: "BRYCK Platform enables parallel dailies management workflow (QC, Sound, Color Correction) along with ingestion; reducing processing time by 50%",
        logo: "/logosOPT/picture.webp",
    },
    {
        id: 5,
        name: "Peters",
        designation: "Global VP (Financial Solutions) - TD Synnex",
        image:"/publicOPT/director.webp",
        text: "TD Synnex Capital is thrilled to support the launch of BRYCK in our channel by offering extended payment solutions that match how customers want to purchase",
        logo: "/logosOPT/tds.webp",
    },
    {
        id: 6,
        name: "Mathieu Leclercq",
        designation: "Be4Post, Workflow Specialist",
        image:"/publicOPT/director.webp",
        text: "RED Connect, the BRYCK storage and RED Control App allowed instant access to R3D files, speeding up rendering and post production tasks in Chile",
        logo: "/logosOPT/be4post.webp",
    },
];

export default function TestimonialsV2() {
    return (
        <section
            className="container-padding section-block-padding relative !bg-[var(--eee-gray)]"
            style={{
                backgroundColor: "var(--background)",
                color: "var(--foreground)",
            }}
        >
            <div className="title text-left title-content-gap">Testimonials</div>

            <div className="w-full">
                <Marquee
                    gradient={true}
                    gradientColor="var(--background)"
                    gradientWidth={100}
                    speed={40}
                    pauseOnHover={true}
                    className="py-4"
                >
                    {testimonials.map((t) => (
                        <div
                            key={t.id}
                            className="bg-[var(--white-black)] rounded-[10px] p-6 flex flex-col gap-4 
                w-[350px] md:w-[400px] h-[300px] mx-4 transition-all transform 
                hover:scale-105 hover:shadow-xl"
                        >
                            {/* Top */}
                            <div className="flex items-start justify-between flex-shrink-0">
                                <div className="flex items-center gap-3">
                                    <div>
                                        <h3 className="font-extrabold text-[24px]">{t.name}</h3>
                                        <p
                                            className="!text-[16px] desc"
                                            style={{ color: "var(--muted)" }}
                                        >
                                            {t.designation}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <hr
                                style={{ borderColor: "var(--muted)", opacity: 0.2 }}
                                className="flex-shrink-0"
                            />

                            {/* Text content */}
                            <div className="flex-1 flex flex-col justify-between min-h-0">
                                <p className="desc !text-[15px] md:!text-[16px] leading-relaxed">
                                    {t.text}
                                </p>

                                {/* Logo container */}
                                <div className="w-full flex justify-end mt-6 flex-shrink-0">
                                    <Image
                                       loading="lazy"
                                        src={t.logo}
                                        alt="testimonial"
                                        width={200}
                                        height={60}
                                        className="w-[50%] object-contain max-h-[60px]"
                                        style={{ width: "auto", height: "auto" }}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </Marquee>
            </div>
        </section>
    );
}