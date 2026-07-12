import { memo, ReactNode, Suspense } from "react"
import FirstScreen from "../../../modules/firstScreen";

type SuspenseReactProps = {
    children: ReactNode
}

const SuspenseReact = ({children}:SuspenseReactProps) => {
    return <Suspense fallback={<FirstScreen/>}>{children}</Suspense>
}

export default memo(SuspenseReact);