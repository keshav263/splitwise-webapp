"use client";

import { FormControl, InputLabel, Select } from "@mui/material";
import React from "react";

export default function FilledSelect(props) {
	const { sx, ...left } = props;
	return (
		<FormControl
			fullWidth
			variant="filled"
			sx={{
				">div": {
					backgroundColor: "#fff",
					border: "1px #E5E7EB solid",
					borderRadius: "5px",
					"&:before": {
						border: "none",
					},
				},
				...sx,
			}}
		>
			<InputLabel id="demo-simple-select-label">{props.label}</InputLabel>
			<Select
				labelId="demo-simple-select-label"
				id="demo-simple-select"
				label={props.label}
				{...left}
			>
				{props.children}
			</Select>
		</FormControl>
	);
}
