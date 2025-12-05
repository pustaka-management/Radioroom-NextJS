// third-party
import { FormattedMessage } from 'react-intl';

// assets
import { Home3, Story, HomeTrendUp, Box1 } from 'iconsax-react';

import { useGetMenu } from 'api/menu';

// IMPORTANT: API returns icon: "Story"
// So key must be EXACTLY "Story"
const icons = {
  dashboard: Home3,
  components: Box1,
  loading: HomeTrendUp,
  Story: Story   // ← FIXED (case-sensitive key)
};

const loadingMenu = {
  id: 'group-dashboard-loading',
  title: <FormattedMessage id="dashboard" />,
  type: 'group',
  children: [
    {
      id: 'default1',
      title: 'default',
      type: 'item',
      url: '/dashboard/default',
      icon: icons.dashboard,
      breadcrumbs: false
    },
    {
      id: 'analytics1',
      title: 'analytics',
      type: 'item',
      url: '/dashboard/analytics',
      icon: icons.Story,   // ← FIXED
      breadcrumbs: false
    }
  ]
};

// ==============================|| MENU ITEMS - API ||============================== //
export const MenuFromAPI = () => {
  const { menu, menuLoading } = useGetMenu();

  if (menuLoading) return loadingMenu;

  const dashboardChildren =
    menu?.children?.find((item) => item.id === 'dashboard')?.children || [];

  const subChildrenList = (children) =>
    children?.map((sub) => fillItem(sub));

  const itemList = (item) => {
    let list = fillItem(item);
    if (item.type === 'collapse') {
      list.children = subChildrenList(item.children);
    }
    return list;
  };

  const childrenList = dashboardChildren.map((child) => ({
    ...fillItem(child),
    type: 'item'
  }));

  return {
    ...menu,
    children: childrenList
  };
};

function fillItem(item, children) {
  let iconName = item?.icon;

  // API always returns undefined for icons
  // So we FORCE correct icons based on ID
  if (item.id === "default" || item.id === "default1") {
    iconName = "dashboard"; // Home3
  }

  if (item.id === "analytics" || item.id === "analytics1") {
    iconName = "Story"; // Story icon
  }

  console.log("Icon name:", iconName);
  const IconComponent = icons[iconName] || Home3;

  return {
    ...item,
    title: <FormattedMessage id={`${item?.title}`} />,
    icon: IconComponent,
    ...(children && { children })
  };
}



