import avatar from "../assets/avatar.jpg"
import logo from "../assets/logo.png"
import MenuList from "../constant/MenuList"
import NavItem from "./NavItem"

function Nav() {
	return (
		<nav className="flex justify-between items-center py-4 container">
			<div className="flex items-center gap-8">
				<img src={logo} className="h-[40px] object-cover" />

				<div className="flex items-center gap-8">
					{MenuList.map((item) => (
						<NavItem
							key={item.name}
							name={item.name}
							Icon={item.icon}
						/>
					))}
				</div>
			</div>

			<img src={avatar} className="w-[40px] rounded-full" />
		</nav>
	);
}

export default Nav