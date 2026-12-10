import styles from "./footer.module.css"
import { links } from "./consts"
import { SectionContent, SectionLayout } from "./section"

export default function Footer() {
	return (
		<SectionLayout asChild>
			<footer>
				<SectionContent
					className={`max-sm:flex-col ${styles.gridd}`}
					classWrapper="border-double text-bg4"
				>
					<ul className="font-sm    flex flex-col  md:flex-row  ">
						{links.map(({ label, link, Icon }) => (
							<li key={link}>
								<a rel="noopener noreferrer" target="_blank" href={link}>
									<Icon />
									<p className="">{label}</p>
								</a>
							</li>
						))}
					</ul>
				</SectionContent>

				<div className="bg-radial-[150%_100%_at_50%_100%] absolute bottom-0 inset-x-0 mix-blend-color-dodge from-fg0 to-transparent to-70% h-120 w-full z-50 contain-[layout_paint_size_strict]    pointer-events-none"></div>
			</footer>
		</SectionLayout>
	)
}
