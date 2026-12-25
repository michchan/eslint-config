/* eslint-disable sort-keys */
/* eslint-disable max-lines */
/* eslint-disable quote-props */
/* eslint-disable quotes */
/* eslint-disable no-magic-numbers */
module.exports = {
  "env": {
    "es2021": true,
    "amd": true,
    "node": true,
  },
  "extends": [
    "eslint:recommended",
    "plugin:import/errors",
    "plugin:import/warnings",
  ],
  "plugins": ["import"],
  "globals": {
    "Atomics": "readonly",
    "SharedArrayBuffer": "readonly",
  },
  "rules": {
    /** --------- Possible errors --------- */
    "no-console": "warn",
    "no-extra-parens": ["error", "functions"],
    "no-promise-executor-return": "error",
    "no-template-curly-in-string": "error",
    "no-unreachable-loop": "error",

    /** --------- Best practice --------- */
    "array-callback-return": "error",
    "brace-style": ["error", "1tbs", { "allowSingleLine": true }],
    "comma-dangle": ["error", {
      "arrays": "always-multiline",
      "objects": "always-multiline",
      "imports": "always-multiline",
      "exports": "always-multiline",
      "functions": "only-multiline",
    }],
    "comma-spacing": ["error", {
      "before": false,
      "after": true,
    }],
    "curly": ["error", "multi-or-nest", "consistent"],
    "class-methods-use-this": "error",
    "default-case-last": "error",
    "dot-location": ["error", "property"],
    "eqeqeq": "error",
    "func-call-spacing": ["error", "never"],
    "grouped-accessor-pairs": "error",
    "keyword-spacing": ["error"],
    "lines-between-class-members": [
      "error",
      "always",
      { "exceptAfterSingleLine": true },
    ],
    "max-classes-per-file": ["error", 1],
    "indent": ["error", 2, {
      "flatTernaryExpressions": false,
      "SwitchCase": 1,
      "ignoreComments": false,
    }],
    "no-alert": "error",
    "no-array-constructor": ["error"],
    "no-caller": "error",
    "no-constructor-return": "error",
    "no-dupe-class-members": ["error"],
    "no-duplicate-imports": ["error"],
    "no-else-return": "error",
    "no-empty-function": ["error"],
    "no-eq-null": "error",
    "no-eval": "error",
    "no-extra-label": "error",
    "no-implicit-coercion": ["error", {
      "boolean": false,
      "number": true,
      "string": false,
      "allow": ["!!", "~"],
    }],
    "no-implied-eval": "error",
    "no-lone-blocks": "error",
    "no-magic-numbers": [
      "warn",
      {
        "ignore": [0, 1, -1, 2, 0.5],
        "ignoreArrayIndexes": true,
        "ignoreDefaultValues": true,
        "enforceConst": true,
        "detectObjects": true,
      },
    ],
    "no-multi-spaces": "error",
    "no-multi-str": "error",
    "no-new-func": "error",
    "no-new-wrappers": "error",
    "no-octal-escape": "error",
    "no-param-reassign": "error",
    "no-redeclare": ["error"],
    "no-proto": "error",
    "no-return-assign": "error",
    "no-return-await": "error",
    "no-script-url": "error",
    "no-self-compare": "error",
    "no-throw-literal": "error",
    "no-unmodified-loop-condition": "error",
    "no-useless-call": "error",
    "no-useless-concat": "error",
    "no-useless-return": "error",
    "prefer-promise-reject-errors": "off",
    "prefer-regex-literals": "error",
    "quotes": ["error", "single"],
    "require-await": "error",
    "space-before-function-paren": ["error", {
      "anonymous": "always",
      "named": "never",
      "asyncArrow": "always",
    }],
    "semi": ["error", "never"],
    "no-unused-vars": "error",
    "wrap-iife": ["error", "inside"],
    "yoda": ["error", "never", { "exceptRange": true }],

    /** --------- Stylistic --------- */
    "array-bracket-spacing": ["error", "never"],
    "array-element-newline": ["error", "consistent"],
    "block-spacing": ["error", "always"],
    "capitalized-comments": "off",
    "comma-style": ["error", "last"],
    "computed-property-spacing": ["error", "never"],
    "eol-last": ["error", "never"],
    "func-names": ["error", "as-needed"],
    "func-style": ["error", "declaration", { "allowArrowFunctions": true }],
    "function-call-argument-newline": ["error", "consistent"],
    "function-paren-newline": ["error", "consistent"],
    "implicit-arrow-linebreak": ["error", "beside"],
    "jsx-quotes": ["error", "prefer-single"],
    "key-spacing": ["error", {
      "beforeColon": false,
      "afterColon": true,
      "mode": "strict",
    }],
    "line-comment-position": ["error", { "position": "above" }],
    "lines-around-comment": ["error", {
      "beforeBlockComment": false,
      "allowBlockStart": true,
      "allowBlockEnd": false,
      "allowObjectStart": true,
      "allowObjectEnd": false,
      "allowArrayStart": true,
      "allowArrayEnd": false,
      "allowClassStart": true,
      "allowClassEnd": false,
    }],
    "max-depth": ["error", 4],
    "max-len": ["error", {
      "code": 120,
      "tabWidth": 2,
      "ignoreUrls": true,
      "ignoreStrings": true,
      // Ignore require and single-line imports from very long module
      "ignorePattern":
        // Ignore require statement
        "(^\\s*(var|const)\\s.+=\\s*require\\s*\\()"
        // Ignore single-line import statement
        + "|(^import\\s([a-zA-Z0-9]+)\\sfrom\\s')"
        // Ignore last-line of import statement
        + "|(^\\}\\sfrom\\s')"
        // Ignore regex literal const declaration
        + "|(^\\s*(var|const)\\s.+=\\s*\/(.+)\/[a-zA-Z]*)",
    }],
    "max-lines": ["error", { "max": 600 }],
    "max-lines-per-function": ["error", 100],
    "max-nested-callbacks": ["error", 4],
    "max-params": ["error", 4],
    "max-statements-per-line": ["error", { "max": 2 }],
    "multiline-comment-style": "off",
    "new-cap": "error",
    "new-parens": "error",
    "newline-per-chained-call": ["error", { "ignoreChainWithDepth": 2 }],
    "no-bitwise": "error",
    "no-inline-comments": "error",
    "no-lonely-if": "error",
    "no-mixed-operators": "error",
    "no-multi-assign": "error",
    "no-multiple-empty-lines": ["error", {
      "max": 1,
      "maxEOF": 0,
      "maxBOF": 0,
    }],
    "no-negated-condition": "error",
    "no-new-object": "error",
    "no-tabs": "error",
    "no-trailing-spaces": "error",
    "no-underscore-dangle": "error",
    "no-unneeded-ternary": "error",
    "no-useless-escape": "warn",
    "no-whitespace-before-property": "error",
    "nonblock-statement-body-position": ["error", "beside", {
      "overrides": {
        "while": "below",
        "do": "any",
        "for": "below",
        "if": "any",
      },
    }],
    "object-curly-newline": ["error", { "consistent": true }],
    "object-curly-spacing": ["error", "always"],
    "object-property-newline": ["error", { "allowAllPropertiesOnSameLine": true }],
    "one-var": ["error", "never"],
    "operator-assignment": ["error", "always"],
    "operator-linebreak": ["error", "before"],
    "padded-blocks": ["error", "never"],
    "prefer-exponentiation-operator": "error",
    "prefer-object-spread": "error",
    "quote-props": ["error", "as-needed"],
    "semi-spacing": ["error", {
      "before": false,
      "after": true,
    }],
    "semi-style": ["error", "last"],
    "sort-keys": ["error", "asc", {
      "caseSensitive": true,
      "natural": true,
      "minKeys": 20,
    }],
    "space-before-blocks": ["error", "always"],
    "space-in-parens": ["error", "never"],
    "space-infix-ops": "error",
    "space-unary-ops": ["error", {
      "words": true,
      "nonwords": false,
    }],
    "spaced-comment": ["error", "always"],
    "switch-colon-spacing": ["error", {
      "after": true,
      "before": false,
    }],
    "template-tag-spacing": ["error", "never"],
    "unicode-bom": "off",
    "wrap-regex": "off",

    /** --------- ES6+ --------- */
    "arrow-body-style": ["error", "as-needed"],
    "arrow-parens": ["error", "as-needed"],
    "arrow-spacing": ["error", {
      "after": true,
      "before": true,
    }],
    "generator-star-spacing": ["error", {
      "before": true,
      "after": false,
    }],
    "no-useless-computed-key": "error",
    "no-useless-constructor": "error",
    "no-useless-rename": "error",
    "no-var": "error",
    "object-shorthand": "error",
    "prefer-arrow-callback": "error",
    "prefer-const": "error",
    "prefer-destructuring": ["warn", {
      "array": true,
      "object": true,
    }, { "enforceForRenamedProperties": false }],
    "prefer-numeric-literals": "error",
    "prefer-rest-params": "error",
    "prefer-spread": "error",
    "prefer-template": "error",
    "rest-spread-spacing": "error",
    // @TODO: Enforce this, since there seems some bugs
    "sort-imports": ["off", {
      "ignoreCase": false,
      "ignoreDeclarationSort": false,
      "ignoreMemberSort": false,
      "memberSyntaxSortOrder": ["none", "all", "multiple", "single"],
      "allowSeparatedGroups": false,
    }],
    "symbol-description": "error",
    "template-curly-spacing": ["error", "never"],
    "yield-star-spacing": ["error", "after"],

    /** --------- Plugin: import --------- */
    "import/no-extraneous-dependencies": "off",
    "import/no-named-as-default": "off",
    "import/no-unresolved": "off",
    "import/named": "off",
    // Three groups with a blank line between them, each sorted alphabetically by path
    "import/order": ["error", {
      "groups": [
        // Packages, Node's own included
        ["builtin", "external"],
        // Aliases, e.g. "@src/server/app"
        ["internal", "unknown"],
        // "../" and "./"
        ["parent", "sibling", "index"],
      ],
      // "@src/..." looks like a scoped package, so it has to be named
      "pathGroups": [{ "pattern": "@src/**", "group": "internal" }],
      "pathGroupsExcludedImportTypes": ["builtin"],
      "newlines-between": "always",
      "alphabetize": { "order": "asc", "caseInsensitive": true },
    }],

    /** ------------------- Restrictions for specific use cases ------------------- */
    "no-restricted-imports": ["error", {
      // Restrict whole-library import for lodash
      "paths": [{
        "name": "lodash",
        "message": "Please import from lodash/<function name> for minimizing the bundle size.",
      }],
      "patterns": [
        "!lodash/*",
      ],
    }],
  },
}