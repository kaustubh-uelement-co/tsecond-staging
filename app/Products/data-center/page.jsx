"use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import PageLoader from "@components/global/PageLoder";

const ProductsDataCenter = dynamic(() => import("@app/Products/ProductsCategory/ProductsDataCenter"), {
  ssr: false,
  loading: () => <PageLoader />,
});

export default function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
     <ErrorBoundary fallback={<div>Error loading product page</div>}>
       <ProductsDataCenter />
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


