"use client";
import { Box, Button, IconButton, Stack, Typography } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import React from "react";
export default function Header() {
	return (
		<Stack
			direction="row"
			sx={{
				justifyContent: "space-between",
				py: 1,
				// position: "sticky",
				// top: 0,
				// left: 0,
				zIndex: 1000,
				height: 100,
				boxSizing: "border-box",
				// background: "transparent",
				// backdropFilter: "blur(15.8px)",
				// WebkitBackdropFilter: "blur(15.8px)",
			}}
			alignItems={"center"}
			overflow="hidden"
		>
			<Link href="/" title="Dockete: Simple invoicing for everyone">
				<Box
					sx={{
						width: {
							mobileXS: 120,
						},
						height: {
							mobileXS: 120,
						},
						position: "relative",
					}}
				>
					<Image
						src={"/logo-black.jpg"}
						sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
						alt="Dockete Logo"
						fill
					/>
				</Box>
			</Link>
			<Stack
				direction="row"
				alignItems="center"
				gap={2}
				sx={{
					display: { mobileXS: "none", tablet: "flex" },
				}}
			>
				<Link
					href="https://play.google.com/store/apps/details?id=com.breath_263.dutchkar&pcampaignid=web_share"
					title="Dockete: Simple invoicing for everyone"
					style={{ textDecoration: "none" }}
				>
					<Typography variant="accent">Download on play store</Typography>
				</Link>
				<Link
					href="https://apps.apple.com/in/app/dutchkar/id6478379391"
					title="Dockete: Simple invoicing for everyone"
					style={{ textDecoration: "none" }}
				>
					<Typography variant="accent">Download on app store</Typography>
				</Link>
			</Stack>
		</Stack>
	);
}
