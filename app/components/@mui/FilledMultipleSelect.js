"use client";

import {
	Box,
	Chip,
	FormControl,
	InputLabel,
	OutlinedInput,
	Select,
} from "@mui/material";
import React from "react";

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
	PaperProps: {
		style: {
			maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
			width: 250,
		},
	},
};

export default function FilledMultipleSelect(props) {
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
			<InputLabel id="demo-multiple-chip-label">{props.label}</InputLabel>
			<Select
				labelId="demo-multiple-chip-label"
				id="demo-multiple-chip"
				multiple
				multiline
				rows={2}
				// input={<OutlinedInput id="select-multiple-chip" label={props.label} />}
				renderValue={(selected) => (
					<Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
						{selected.map((value) => (
							<Chip key={value} label={value} />
						))}
					</Box>
				)}
				MenuProps={MenuProps}
				{...left}
			>
				{props.children}
			</Select>
		</FormControl>
	);
}
