import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";

const ProductsEdgeStorage = dynamic(() => import("@app/Products/ProductsCategory/ProductsEdgeStorage"), {
  ssr: false,
  loading: () => <PageLoader />,
});

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
     <ErrorBoundary fallback={<div>Error loading product page</div>}>
       <ProductsEdgeStorage />
     </ErrorBoundary>
    </Suspense>
  );
}

// Error boundary component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}


