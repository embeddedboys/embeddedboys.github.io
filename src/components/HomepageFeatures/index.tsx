import clsx from "clsx";
import Heading from "@theme/Heading";
import Link from "@docusaurus/Link";
import styles from "./styles.module.css";

type FeatureLink = {
	label: string;
	to: string;
	external?: boolean;
};

type FeatureItem = {
	title: string;
	Svg: React.ComponentType<React.ComponentProps<"svg">>;
	description: JSX.Element;
	link: FeatureLink;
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
		link: {
			label: "浏览产品 →",
			to: "/products",
		},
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
		link: {
			label: "查看文档 →",
			to: "https://docs.embeddedboys.com/",
			external: true,
		},
	},
	{
		title: "本地下载",
		Svg: require("@site/static/img/undraw_docusaurus_tree.svg").default,
		description: (
			<>
				固件、数据手册、开发工具与硬件资料的本地镜像，
				支持搜索与分类筛选，下载稳定。
			</>
		),
		link: {
			label: "前往下载中心 →",
			to: "https://embeddedboys.com/uploads/",
			external: true,
		},
	},
];

function Feature({ title, Svg, description, link }: FeatureItem) {
	return (
		<div className={clsx("col col--4")}>
			<div className="text--center">
				<Svg className={styles.featureSvg} role="img" />
			</div>
			<div className="text--center padding-horiz--md">
				<Heading as="h3">{title}</Heading>
				<p>{description}</p>
				{link.external ? (
					<a className={styles.featureLink} href={link.to}>
						{link.label}
					</a>
				) : (
					<Link className={styles.featureLink} to={link.to}>
						{link.label}
					</Link>
				)}
			</div>
		</div>
	);
}

export default function HomepageFeatures(): JSX.Element {
	return (
		<section className={styles.features}>
			<div className="container">
				<Heading as="h2" className={styles.srOnly}>
					核心特色
				</Heading>
				<div className="row">
					{FeatureList.map((props, idx) => (
						<Feature key={idx} {...props} />
					))}
				</div>
			</div>
		</section>
	);
}
