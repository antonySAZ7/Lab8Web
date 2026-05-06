import js from "@eslint/js"
import globals from "globals"
import tseslint from "typescript-eslint"
import pluginReact from "eslint-plugin-react"

export default [

  js.configs.recommended,
  ...tseslint.configs.recommended,
  pluginReact.configs.flat.recommended,


  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
    plugins: {
      react: pluginReact
    },
    languageOptions: {
      globals: globals.browser
    },
    settings: {
      react: {
        version: "detect"
      }
    },
    rules: {

      "react/react-in-jsx-scope": "off",
      "react/prop-types": "off",


      "react/jsx-no-target-blank": "off",


      semi: ["error", "never"],
      "max-len": ["error", { code: 120 }]
    }
  }
]