import { TextField } from "@mui/material";

const StandardTextField = (props) => {
	const { sx, ...left } = props;
	return (
		<input
			style={{
				fontSize: "2rem",
				border: "none",
				background: "transparent",
				fontWeight: 800,
				margin: "16px 0",
				zIndex: 1000,
				...sx,
			}}
			{...left}
		/>
	);
};

export default StandardTextField;
