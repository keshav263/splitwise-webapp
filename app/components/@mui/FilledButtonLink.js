import { Button } from "@mui/material";
import Link from "next/link";
import React from "react";

export default function FilledButtonLink(props) {
	const { sx, ...left } = props;
	return (
		<Button
			LinkComponent={Link}
			variant="contained"
			sx={{
				p: 1,
				px: 2,
				borderRadius: 2,
				textTransform: "capitalize",
				fontWeight: 600,
				...sx,
			}}
			{...left}
		>
			{props.children}
		</Button>
	);
}
