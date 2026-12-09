import Htmlwebpackplugin from "html-webpack-plugin";
export default{
    mode:"development",
    entry:"./src/index.js",
    output: {
        filename:"main.js",
        clean: true,
    },
    module: {
        rules:[
            {
            test: /\.(jpg|jpeg|png|gif)$/i,
            type: "asset/resource"
            }
        ]
    },

    plugins: [
        new Htmlwebpackplugin({
            template : "./src/index.html"
        }),
    ],
}