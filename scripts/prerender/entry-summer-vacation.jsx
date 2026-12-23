import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { Helmet } from "react-helmet";

import BlogPostSummerVacation from "@/pages/blog/BlogPostSummerVacation.jsx";

export const route =
  "/blog/o-cuidado-nao-tira-ferias";

export function render() {
  try {
    const html = renderToString(
      <StaticRouter location={route}>
        <BlogPostSummerVacation />
      </StaticRouter>
    );

    const helmet = Helmet.renderStatic();

    return {
      route,
      html,
      head: {
        title: helmet.title.toString(),
        meta: helmet.meta.toString(),
        link: helmet.link.toString(),
        script: helmet.script.toString(),
        htmlAttributes: helmet.htmlAttributes.toString(),
      },
    };
  } catch (error) {
    Helmet.renderStatic();
    throw error;
  }
}