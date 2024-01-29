"use client";
import React from "react";
import Terms from "@/app/components/content/Privacy.mdx";
import { Box } from "@mui/material";
export default function page() {
	return (
		<Box sx={{ bgcolor: "common.main", p: 4, m: 0 }}>
			<Terms />
		</Box>
	);
}
