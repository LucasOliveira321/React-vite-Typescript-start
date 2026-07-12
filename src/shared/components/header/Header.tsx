import { memo, useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Dropdown from 'antd/es/dropdown/index';
import Drawer from 'antd/es/drawer/index';
import Menu from 'antd/es/menu/index';
import Modal from 'antd/es/modal/index';
import Avatar from 'antd/es/avatar/index';
import Button from 'antd/es/button/button';
import type { MenuProps } from 'antd/es/menu/menu';
import {
    DownOutlined,
    UserOutlined,
    MenuOutlined,
    HomeOutlined
} from '@ant-design/icons';

import HorizontalLogo from '../images/HorizontalLogo';
import { HeaderContainer } from "./Header.style";
import { useGlobalReducer } from '../../../store/reducers/globalReducer/useGlobalReducer';
import { NotificationEnum } from '../../types/NotificationType';
import { ContainerLogoName, NameCompany } from '../menu/menu.style';
import { useWindowSize } from '../../hooks/useWindowSize';
import { useUserPermissions } from '../../hooks/useUserPermissions';
import { useRequests } from '../../hooks/useRequests';
import { URL_LOGOUT } from '../../constants/urls';
import { MethodsEnum } from '../../enums/methods.enum';
import { LoginRoutesEnum } from '../../../modules/login/routes';
import { HomeRoutesEnum } from '../../../modules/home/routes';
import Logo from '../images/Logo';

type MenuItem = Required<MenuProps>['items'][number];

const menuAccessMap: Record<string, { methods: string[], paths: string[] }> = {
    home_key: {
        methods: [],
        paths: []
    },
    dashboard_key: {
        methods: ["get"],
        paths: ["/api/bidder/auctions/wait-definition"]
    }
};

const Header = () => {
    const navigate = useNavigate();
    const { request } = useRequests();
    const [open, setOpen] = useState(false);
    const { setNotification } = useGlobalReducer();

    const { permissions } = useUserPermissions();

    const showModal = useCallback(() => setOpen(true), []);
    const hideModal = useCallback(() => setOpen(false), []);

    const [userName, setUserName] = useState<string>('');

    useEffect(() => {
        if (permissions) setUserName(`${permissions.first_name} ${permissions.last_name}`);
    }, [permissions])

    const userPhoto = '';

    const items: MenuProps['items'] = [
        {
            key: '3',
            label: 'Sair',
            danger: true,
            onClick: showModal,
        }
    ];

    // MENU
    const { width } = useWindowSize();
    const [drawerVisible, setDrawerVisible] = useState(false);

    const showDrawer = () => setDrawerVisible(true);
    const closeDrawer = () => setDrawerVisible(false);

    const itemsHamburger: MenuItem[] = [
        {
            key: 'home_key',
            icon: <HomeOutlined />,
            label: 'Home',
            onClick: () => navigate(HomeRoutesEnum.HOME)
        },
        // {
        //     key: 'dashboard_requests_key',
        //     icon: <CheckOutlined />,
        //     label: 'Aprovações',
        //     children: [
        //         { key: 'dashboard_requests_wait_definition_key', label: 'Aprovar Lotes', onClick: () => navigate(DashboardRoutesEnum.DASHBOARD_REQUESTS) },
        //         { key: 'dashboard_history_key', label: 'Histórico de Lotes', onClick: () => navigate(DashboardRoutesEnum.DASHBOARD_HISTORY) }
        //     ],
        // },
    ];

    const hasPermission = (key: string | undefined): boolean => {
        if (!key) return false;
        const access = menuAccessMap[key];
        if (!access) return false;
        const { paths, methods } = access;
        if (paths.length === 0 && methods.length === 0) return true;
        return paths.some((path) =>
            permissions?.permissions.some((perm) =>
                perm.path === path &&
                methods.some((method) => perm[method as keyof typeof perm] === true)
            )
        );
    };


    const hasChildren = (item: MenuItem): item is MenuItem & { children: MenuItem[] } => {
        return Array.isArray((item as any).children);
    };

    const isSellerOnlyItem = (key: string) =>
        key === 'dashboard_key';

    const filterMenu = (items: MenuItem[]): MenuItem[] => {
        return items.filter((item: any) => {
            if (item && item.key) {
                const key = item.key.toString();
                const isSellerRequired = isSellerOnlyItem(key);
                const canShowByCompanyType = !isSellerRequired || permissions?.company_type === 'SELLER';
                if (hasChildren(item)) {
                    item.children = filterMenu(item.children);
                    return item.children.length > 0 && hasPermission(key) && canShowByCompanyType;
                }
                return hasPermission(key) && canShowByCompanyType;
            }
        })
    };

    const filteredItems = permissions ? filterMenu(itemsHamburger) : [];

    // UTILS
    const handleLogout = () => {
        request(URL_LOGOUT, MethodsEnum.GET).then(() => {
            navigate(LoginRoutesEnum.LOGIN);
            setNotification('Sessão encerrada!', NotificationEnum.SUCCESS);
        })
    }

    return (
        <>
            <Modal title="Atenção"
                open={open}
                onOk={handleLogout}
                onCancel={hideModal}
                okText="Sim"
                cancelText="Cancelar">
                <p>Tem certeza que deseja sair?</p>
            </Modal>

            <HeaderContainer>
                <ContainerLogoName>
                    {width < 768 ?
                        <Logo style={{ width: '50px', height: '50px', margin: '15px 0 0 0' }} /> :
                        <HorizontalLogo style={{ width: '170px', margin: '0px 16px' }} />
                    }
                    {width > 768 ? <NameCompany style={{ marginTop: '8px' }}>Menu</NameCompany> : <></>}
                    <Button icon={<MenuOutlined style={{ color: "var(--gray4)" }} />}
                        type="link"
                        style={{ margin: '0px 16px', marginTop: '10px', fontSize: '24px', color: 'var(--gray4)' }}
                        onClick={showDrawer} />
                </ContainerLogoName>

                <Dropdown menu={{ items }}>
                    <Button type="link"
                        style={width > 768 ? {
                            display: 'flex',
                            alignItems: 'center',
                            margin: '15px 15px 0px 0px',
                            height: '45px',
                            backgroundColor: 'var(--blue1)',
                            color: 'white',
                            fontWeight: 500
                        } : {
                            display: 'flex',
                            alignItems: 'center',
                            margin: '15px 15px 0px 0px',
                            height: '45px',
                            backgroundColor: 'var(--blue1)',
                            color: 'white',
                            fontSize: '12px',
                            fontWeight: 500
                        }}>
                        <Avatar src={userPhoto || undefined}
                            icon={!userPhoto && <UserOutlined />}
                            style={{ marginRight: 8 }} />
                        {userName} <DownOutlined />
                    </Button>
                </Dropdown>
            </HeaderContainer>
            <Drawer title="Menu"
                placement="left"
                onClose={closeDrawer}
                open={drawerVisible}
                width={280}>
                <Menu mode="inline" items={filteredItems} />
            </Drawer>
        </>
    );
};

export default memo(Header);
