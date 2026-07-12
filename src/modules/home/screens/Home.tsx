import { lazy, Suspense } from "react";

import FirstScreen from "../../firstScreen";

const Screen = lazy(() => import("../../../shared/components/screen/Screen"));

// BREADCRUMB
const listBreadcrumb = [{ name: 'Home' }];

const Home = () => {

    return (
        <Suspense fallback={<FirstScreen />}>
            <Screen listBreadcrumb={listBreadcrumb}>
                <></>
            </Screen>
        </Suspense>
    )
}

export default Home;