import React from "react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
// import Rupay from "../components/payment-gateway-rupay/payment-gateway-rupay";

import dynamic from "next/dynamic";

const Rupay = dynamic(
  () => import("../components/payment-gateway-rupay/payment-gateway-rupay"),
  {
    ssr: false,
  }
);

const PaymentGatewayRupay = () => {
  return (
    <>
      <Header />
      <Rupay />

      <Footer />
    </>
  );
};

export default PaymentGatewayRupay;
