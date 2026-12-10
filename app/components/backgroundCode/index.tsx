"use client"
import { useEffect } from "react"
import { initializeCodeBackground } from "./backgroundCodeHelper"
import styles from "./code.module.css"

export function BackgroundCode() {
	useEffect(() => {
		const unsubscribeBackground = initializeCodeBackground()

		return () => {
			unsubscribeBackground()
		}
	}, [])

	return (
		<div className={styles.codeWrapper}>
			<div className={styles.codeLayer}>
				<pre>
					<code
						id="bg-code"
						className="overflow-hidden text-[11px]  opacity-0 data-rendered:opacity-40 md:data-rendered:opacity-100 transition-opacity duration-1200 delay-250     absolute top-24 [text-shadow:0_0_8px_currentColor] left-0 "
					></code>
				</pre>
			</div>
		</div>
	)
}
