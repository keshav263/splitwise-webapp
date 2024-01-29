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
				px: { mobileXS: 2, tabletL: 12 },
				py: 1,
				position: "sticky",
				top: 0,
				left: 0,
				zIndex: 1000,
				height: 100,
				width: "100vw",
				boxSizing: "border-box",
				background: "background.grey",
				backdropFilter: "blur(15.8px)",
				WebkitBackdropFilter: "blur(15.8px)",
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
						src={"/logo.png"}
						sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
						alt="Dockete Logo"
						fill
					/>
				</Box>
			</Link>
		</Stack>
	);
}
