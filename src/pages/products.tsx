import clsx from "clsx";
import type { ReactNode } from "react";
import Link from "@docusaurus/Link";
import Layout from "@theme/Layout";
import Heading from "@theme/Heading";

import styles from "./products.module.css";

type ProductLink = {
	label: string;
	to: string;
};

type ProductItem = {
	title: string;
	badge: string;
	description: string;
	links: ProductLink[];
};

type ProductGroup = {
	id: string;
	title: string;
	subtitle: string;
	items: ProductItem[];
};

const productGroups: ProductGroup[] = [
	{
		id: "boards",
		title: "Pico 显示拓展板",
		subtitle: "基于 RP2040 的 Pico DM 系列显示模组",
		items: [
			{
				title: "Pico DM QD3503728",
				badge: "MicroPython · FreeRTOS",
				description:
					"Pico DM 系列显示模组，MicroPython / FreeRTOS 固件、LVGL 示例与测试工具齐全。",
				links: [
					{
						label: "产品文档",
						to: "/docs/product-category/pico-display-boards/pico-dm-qd3503728",
					},
					{
						label: "产品维基",
						to: "https://docs.embeddedboys.com/Pico_DM_QD3503728/",
					},
					{
						label: "固件下载",
						to: "https://embeddedboys.com/uploads/",
					},
					{
						label: "源码（Gitee）",
						to: "https://gitee.com/embeddedboys/Pico_DM_QD3503728",
					},
				],
			},
			{
				title: "Pico DM FPC032MRA003",
				badge: "MicroPython · LVGL",
				description:
					"Pico DM 系列显示模组，MicroPython 固件与 LVGL 示例，含硬件原理图。",
				links: [
					{
						label: "产品文档",
						to: "/docs/product-category/pico-display-boards/pico-dm-fpc032mra003",
					},
					{
						label: "产品维基",
						to: "https://docs.embeddedboys.com/Pico_DM_FPC032MRA003/",
					},
					{
						label: "固件下载",
						to: "https://embeddedboys.com/uploads/",
					},
				],
			},
			{
				title: "Pico DM GTM0375HI1T02",
				badge: "显示模组",
				description:
					"Pico DM 系列显示模组，产品文档与固件源码。",
				links: [
					{
						label: "产品文档",
						to: "/docs/product-category/pico-display-boards/pico-dm-gtm0375hi1t02",
					},
					{
						label: "产品维基",
						to: "https://docs.embeddedboys.com/Pico_DM_GTM0375HI1T02/",
					},
					{
						label: "源码（GitHub）",
						to: "https://github.com/embeddedboys/Pico_DM_GTM0375HI1T02",
					},
				],
			},
			{
				title: "Pico DM 1P5623",
				badge: "显示模组",
				description: "Pico DM 系列显示模组。",
				links: [
					{
						label: "产品文档",
						to: "/docs/product-category/pico-display-boards/pico-dm-1p5623",
					},
					{
						label: "源码（GitHub）",
						to: "https://github.com/embeddedboys/Pico_DM_1P5623",
					},
					{
						label: "SoCIP 移植",
						to: "https://github.com/embeddedboys/pico_dm_1p5623_soocip",
					},
				],
			},
		],
	},
	{
		id: "linux",
		title: "Raspberry Pi 与嵌入式 Linux",
		subtitle: "显示 HAT、USB 显示器与 Linux 开发板",
		items: [
			{
				title: "RPi DM YT350S006",
				badge: "Raspberry Pi HAT",
				description:
					"基于 YT350S006（ST7796U）的 Raspberry Pi 系列显示 HAT。",
				links: [
					{
						label: "产品文档",
						to: "/docs/product-category/rp-dm-yt350s006",
					},
					{
						label: "源码（GitHub）",
						to: "https://github.com/embeddedboys/RPi_DM_YT350S006",
					},
					{
						label: "Linux 移植",
						to: "https://github.com/embeddedboys/pico_dm_yt350s006_linux",
					},
				],
			},
			{
				title: "Pico USB Display",
				badge: "USB 显示器",
				description:
					"用 Raspberry Pi Pico 把显示屏与触摸面板集成成 USB 显示器。",
				links: [
					{
						label: "产品文档",
						to: "/docs/product-category/pico-usb-display",
					},
					{
						label: "源码（GitHub）",
						to: "https://github.com/embeddedboys/Pico-USB-Display",
					},
					{
						label: "Linux 内核驱动",
						to: "https://github.com/embeddedboys/PUD-kernel-drivers",
					},
				],
			},
			{
				title: "XeniaClock",
				badge: "RP2040",
				description:
					"全开源桌面时钟小玩意：电子纸显示、支持网络，基于 RP2040。",
				links: [
					{
						label: "产品文档",
						to: "/docs/product-category/xenia-clock",
					},
					{
						label: "源码（GitHub）",
						to: "https://github.com/embeddedboys/XeniaClock",
					},
				],
			},
			{
				title: "HamsterBear",
				badge: "嵌入式 Linux",
				description: "基于 Allwinner F1C200s 的嵌入式 Linux 开发板。",
				links: [
					{
						label: "产品文档",
						to: "/docs/product-category/hamster-bear",
					},
					{
						label: "源码（GitHub）",
						to: "https://github.com/embeddedboys/HamsterBear",
					},
					{
						label: "项目站点",
						to: "https://embeddedboys.github.io/HamsterBear/",
					},
				],
			},
			{
				title: "树莓派 / RP2040",
				badge: "平台资料",
				description:
					"本站 Pico DM 系列显示模组基于 Raspberry Pi RP2040 芯片。",
				links: [
					{
						label: "产品文档",
						to: "/docs/product-category/raspberrypi",
					},
					{
						label: "RP2040 数据手册",
						to: "https://datasheets.raspberrypi.com/rp2040/rp2040-datasheet.pdf",
					},
				],
			},
		],
	},
	{
		id: "resources",
		title: "工具与资源",
		subtitle: "开发工具、数据手册与社区入口",
		items: [
			{
				title: "下载中心",
				badge: "本地镜像",
				description:
					"固件、数据手册、开发工具与硬件文件的统一下载入口，支持搜索与分类筛选。",
				links: [
					{
						label: "访问下载中心",
						to: "https://embeddedboys.com/uploads/",
					},
				],
			},
			{
				title: "开发工具",
				badge: "工具链",
				description:
					"Pico DM 系列开发常用工具：Visual Studio Code、Git、Thonny。",
				links: [
					{
						label: "工具说明",
						to: "/docs/product-category/tools",
					},
					{
						label: "安装包下载",
						to: "https://embeddedboys.com/uploads/",
					},
				],
			},
			{
				title: "产品文档站",
				badge: "Docs",
				description:
					"各产品的详细开发文档、移植说明与硬件资料。",
				links: [
					{
						label: "docs.embeddedboys.com",
						to: "https://docs.embeddedboys.com/",
					},
					{
						label: "在线论坛",
						to: "https://forum.embeddedboys.com/",
					},
				],
			},
		],
	},
];

function ProductCard({ item }: { item: ProductItem }): ReactNode {
	return (
		<article className={clsx("card", styles.card)}>
			<div className={styles.cardHead}>
				<Heading as="h3" className={styles.cardTitle}>
					{item.title}
				</Heading>
				<span className={styles.badge}>{item.badge}</span>
			</div>
			<p className={styles.desc}>{item.description}</p>
			<div className={styles.links}>
				{item.links.map((link, idx) => {
					const isExternal = /^https?:\/\//.test(link.to);
					return isExternal ? (
						<a
							key={idx}
							className={clsx(
								styles.link,
								idx === 0 && styles.linkPrimary,
							)}
							href={link.to}
							target="_blank"
							rel="noopener noreferrer"
						>
							{link.label} ↗
						</a>
					) : (
						<Link
							key={idx}
							className={clsx(
								styles.link,
								idx === 0 && styles.linkPrimary,
							)}
							to={link.to}
						>
							{link.label} →
						</Link>
					);
				})}
			</div>
		</article>
	);
}

function ProductsHeader(): ReactNode {
	return (
		<header className={clsx("hero hero--primary", styles.heroBanner)}>
			<div className="container">
				<Heading as="h1" className="hero__title">
					产品中心
				</Heading>
				<p className="hero__subtitle">
					EmbeddedBoys 开源软硬件产品 · 从 Pico 显示模组到嵌入式 Linux
				</p>
				<div className={styles.buttons}>
					<Link
						className="button button--secondary button--lg"
						to="https://embeddedboys.com/uploads/"
					>
						下载中心
					</Link>
					<a
						className="button button--outline button--secondary button--lg"
						href="#boards"
					>
						浏览产品
					</a>
				</div>
			</div>
		</header>
	);
}

export default function Products(): ReactNode {
	return (
		<Layout
			title="产品中心"
			description="EmbeddedBoys 产品中心：Pico DM 显示拓展板、Raspberry Pi 显示 HAT、USB 显示器与嵌入式 Linux 开发板。"
		>
			<ProductsHeader />
			<main className={styles.main}>
				<div className="container">
					{productGroups.map((group) => (
						<section
							key={group.id}
							id={group.id}
							className={styles.group}
						>
							<div className={styles.groupHead}>
								<Heading as="h2" className={styles.groupTitle}>
									{group.title}
								</Heading>
								<span className={styles.groupSub}>
									{group.subtitle}
								</span>
							</div>
							<div className={styles.grid}>
								{group.items.map((item) => (
									<ProductCard key={item.title} item={item} />
								))}
							</div>
						</section>
					))}
				</div>
			</main>
		</Layout>
	);
}
