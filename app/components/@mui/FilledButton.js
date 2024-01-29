import { Button } from "@mui/material";
import React from "react";

export default function FilledButton(props) {
	const { sx, ...left } = props;
	return (
		<Button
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
