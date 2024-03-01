"use client";
import { CircularProgress, Stack, Typography } from "@mui/material";
import React, { useEffect } from "react";

export default function page() {
	useEffect(() => {
		try {
			const userAgent = window.navigator.userAgent.toLowerCase();
			const isAndroid = /android/.test(userAgent);
			const isIOS = /iphone|ipad|ipod/.test(userAgent);
			console.log(userAgent);
			if (isAndroid) {
				window.location.href = "market://details?id=com.breath_263.dutchkar";
			} else if (isIOS) {
				window.location.href =
					"itms-apps://apps.apple.com/in/app/dutchkar/id6478379391";
			} else {
				window.location.href =
					"https://play.google.com/store/apps/details?id=com.breath_263.dutchkar";
			}
		} catch (error) {
			window.location.href =
				"https://play.google.com/store/apps/details?id=com.breath_263.dutchkar";
		}
	}, []);

	return (
		<Stack
			sx={{
				height: "100vh",
				width: "100vw",
				alignItems: "center",
				justifyContent: "center",
			}}
		>
			<CircularProgress color="primary" />
			<Typography variant="title">Redirecting to store</Typography>
		</Stack>
	);
}
