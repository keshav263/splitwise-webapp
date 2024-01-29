import { Button } from "@mui/material";
import Link from "next/link";
import React from "react";

export default function OutlinedButtonLink(props) {
	const { sx, ...left } = props;
	return (
		<Button
			LinkComponent={Link}
			variant="outlined"
			sx={{
				color: "primary.main",
				p: 1,
				px: {
					mobileXS: 1,
					tabletL: 2,
				},
				border: "1.5px primary.main solid",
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
