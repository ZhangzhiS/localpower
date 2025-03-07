import type { App } from "vue";
import { createRouter, createWebHashHistory, RouteRecordRaw } from "vue-router";
import Home from "@/components/Icons/Home.vue";
import Browser from "@/components/Icons/Browser.vue";
import Telegram from "@/components/Icons/Telegram.vue";
import Scripts from "@/components/Icons/Scripts.vue";

import { TOKEN_KEY } from "@/enums";

export const Layout = () => import("@/layout/index.vue");

// 静态路由
export const constantRoutes: RouteRecordRaw[] = [
	{
		path: "/",
		component: Layout,
		redirect: "/home",
		children: [
			{
				path: "/home",
				name: "Home",
				component: () => import("@/views/home/index.vue"),
				meta: { title: "Home", icon: Home, hidden: false },
			},
			{
				path: "/browser",
				name: "Browser",
				component: () => import("@/views/browser/index.vue"),
				meta: { title: "Browser", icon: Browser, hidden: false },
			},
			{
				path: "/telegram",
				name: "Telegram",
				component: () => import("@/views/telegram/index.vue"),
				meta: { title: "Telegram", icon: Telegram, hidden: false },
			},
			{
				path: "/scripts",
				name: "Scripts",
				component: () => import("@/views/scripts/index.vue"),
				meta: { title: "Scripts", icon: Scripts, hidden: false },
			},
		],
	},
	{
		path: "/redirect/:path(.*)",
		component: () => import("@/views/other/redirect/index.vue"),
		meta: { hidden: true },
	},
	{
		path: "/auth",
		component: () => import("@/views/other/auth/index.vue"),
		meta: { title: "Login", hidden: true },
	},
	{
		path: "/err/start",
		component: () => import("@/views/other/err/startError/index.vue"),
		meta: { title: "Error", hidden: true },
	},
];

/**
 * 创建路由
 */
export const router = createRouter({
	history: createWebHashHistory(),
	routes: constantRoutes,
	// 刷新时，滚动条位置还原
	scrollBehavior: () => ({ left: 0, top: 0 }),
});

const whiteList = ["/auth", "/err/start"];

router.beforeEach(async (to, _from, next) => {
	const hasToken = localStorage.getItem(TOKEN_KEY);
	console.log(to.path, to.path.indexOf("/redirect") === 0);
	if (hasToken) {
		if (to.path === "/auth") {
			next({ path: "/" });
			return;
		}
		next();
	} else {
		if (whiteList.includes(to.path) || to.path.indexOf("/redirect") === 0) {
			next();
		} else {
			next({ path: "/auth" });
		}
	}
});

// 全局注册 router
export function setupRouter(app: App<Element>) {
	app.use(router);
}
