function NavItem({
	name,
	Icon
}) {
  return (
		<div className="flex items-center gap-2 text-md font-semibold cursor-pointer text-white">
			<Icon />
			<span>{name}</span>
		</div>
	)
}

export default NavItem