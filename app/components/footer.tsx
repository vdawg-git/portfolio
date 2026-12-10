import styles from "./footer.module.css"
import { links } from "./consts"
import { SectionContent, SectionLayout } from "./section"

export default function Footer() {
	return (
		<SectionLayout asChild border="major" border-top="double">
			<footer>
				<SectionContent
					className={`max-sm:flex-col border-double border-t-4 border-b-4 ${styles.gridd}`}
				>
					<ul className="font-sm  flex flex-col  md:flex-row  ">
						{links.map(({ label, link, Icon }) => (
							<li key={link} className="text-dimOrange">
								<a rel="noopener noreferrer" target="_blank" href={link}>
									<Icon />
									<p className="text-dimOrange">{label}</p>
								</a>
							</li>
						))}
					</ul>
					<ul className="col-start-2 -col-end-1 max-sm:row-start-1 max-sm:row-end-2">
						<li className="flex items-center justify-start sm:justify-end">
							<a
								rel="noopener noreferrer"
								target="_blank"
								href="https://github.com/vdawg-git/vdawg-git.github.io"
							>
								<div className="i-pixelarticons-external-link size-6" />
								<p className="text-dimOrange">view source</p>
							</a>
						</li>
					</ul>
				</SectionContent>

				<div className="bg-radial-[150%_100%_at_50%_100%] absolute bottom-0 inset-x-0 mix-blend-color-dodge from-fg0 to-transparent to-70% h-120 w-full z-50 contain-[layout_paint_size_strict]    pointer-events-none"></div>
			</footer>
		</SectionLayout>
	)
}
