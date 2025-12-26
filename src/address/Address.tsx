import { Fragment } from 'react';

export type AddressProps = {
	streetAddress: string;
	address2?: string;
	city: string;
	state: string;
	zip: string;
	enableGoogleMaps: boolean;
	breakEachLine: boolean;
	fontFamily: 'headings' | 'body';
};

export default function Address(props: AddressProps) {
	const { streetAddress, address2, city, state, zip, breakEachLine } = props;
	const els = [streetAddress, address2, city, state, zip];

	const filteredEls = els.filter(Boolean);
	return (
		<address
			style={{
				fontStyle: 'normal',
				fontFamily:
					props.fontFamily === 'headings'
						? 'Georgia, serif'
						: 'Arial, sans-serif',
				textDecoration: props.enableGoogleMaps ? 'underline' : 'none',
			}}>
			{filteredEls.map((el, index) => (
				<Fragment key={index}>
					<span>{el}</span>
					{index < filteredEls.length - 1 && (
						<Fragment>
							{', '}
							{breakEachLine && <br />}
						</Fragment>
					)}
				</Fragment>
			))}
		</address>
	);
}
