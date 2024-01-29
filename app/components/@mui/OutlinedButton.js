import { Button } from "@mui/material";
import React from "react";

export default function OutlinedButton(props) {
	const { sx, ...left } = props;
	return (
		<Button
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
