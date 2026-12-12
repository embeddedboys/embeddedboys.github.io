import clsx from "clsx";
import Heading from "@theme/Heading";
import styles from "./styles.module.css";

type FeatureItem = {
	title: string;
	Svg: React.ComponentType<React.ComponentProps<"svg">>;
	description: JSX.Element;
};

const FeatureList: FeatureItem[] = [
	{
		title: "完全开源",
		Svg: require("@site/static/img/undraw_docusaurus_mountain.svg")
			.default,
		description: (
			<>
				我们开发的每一个项目都具有完全开源的软、硬件设计，基于MIT许可证
			</>
		),
	},
	{
		title: "文档齐全",
		Svg: require("@site/static/img/undraw_docusaurus_react.svg")
			.default,
		description: (
			<>
				我们提供了完整的开发文档，并且整理了所有需要的资料。
				不管您是初学者还是资深工程师，都将轻松上手。
			</>
		),
	},
];

function Feature({ title, Svg, description }: FeatureItem) {
	return (
		<div className={clsx("col col--4")}>
			<div className="text--center">
				<Svg className={styles.featureSvg} role="img" />
			</div>
			<div className="text--center padding-horiz--md">
				<Heading as="h3">{title}</Heading>
				<p>{description}</p>
			</div>
		</div>
	);
}

export default function HomepageFeatures(): JSX.Element {
	return (
		<section className={styles.features}>
			<div className="container">
				<div className="row">
					{FeatureList.map((props, idx) => (
						<Feature key={idx} {...props} />
					))}
				</div>
			</div>
		</section>
	);
}
