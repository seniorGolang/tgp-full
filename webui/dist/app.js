var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// ../node_modules/fast-xml-parser/src/util.js
var require_util = __commonJS({
  "../node_modules/fast-xml-parser/src/util.js"(exports) {
    "use strict";
    var nameStartChar = ":A-Za-z_\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD";
    var nameChar = nameStartChar + "\\-.\\d\\u00B7\\u0300-\\u036F\\u203F-\\u2040";
    var nameRegexp = "[" + nameStartChar + "][" + nameChar + "]*";
    var regexName = new RegExp("^" + nameRegexp + "$");
    var getAllMatches = function(string, regex) {
      const matches = [];
      let match = regex.exec(string);
      while (match) {
        const allmatches = [];
        allmatches.startIndex = regex.lastIndex - match[0].length;
        const len = match.length;
        for (let index = 0; index < len; index++) {
          allmatches.push(match[index]);
        }
        matches.push(allmatches);
        match = regex.exec(string);
      }
      return matches;
    };
    var isName = function(string) {
      const match = regexName.exec(string);
      return !(match === null || typeof match === "undefined");
    };
    exports.isExist = function(v) {
      return typeof v !== "undefined";
    };
    exports.isEmptyObject = function(obj) {
      return Object.keys(obj).length === 0;
    };
    exports.merge = function(target, a, arrayMode) {
      if (a) {
        const keys = Object.keys(a);
        const len = keys.length;
        for (let i = 0; i < len; i++) {
          if (arrayMode === "strict") {
            target[keys[i]] = [a[keys[i]]];
          } else {
            target[keys[i]] = a[keys[i]];
          }
        }
      }
    };
    exports.getValue = function(v) {
      if (exports.isExist(v)) {
        return v;
      } else {
        return "";
      }
    };
    var DANGEROUS_PROPERTY_NAMES = [
      // '__proto__',
      // 'constructor',
      // 'prototype',
      "hasOwnProperty",
      "toString",
      "valueOf",
      "__defineGetter__",
      "__defineSetter__",
      "__lookupGetter__",
      "__lookupSetter__"
    ];
    var criticalProperties = ["__proto__", "constructor", "prototype"];
    exports.isName = isName;
    exports.getAllMatches = getAllMatches;
    exports.nameRegexp = nameRegexp;
    exports.DANGEROUS_PROPERTY_NAMES = DANGEROUS_PROPERTY_NAMES;
    exports.criticalProperties = criticalProperties;
  }
});

// ../node_modules/fast-xml-parser/src/validator.js
var require_validator = __commonJS({
  "../node_modules/fast-xml-parser/src/validator.js"(exports) {
    "use strict";
    var util = require_util();
    var defaultOptions = {
      allowBooleanAttributes: false,
      //A tag can have attributes without any value
      unpairedTags: []
    };
    exports.validate = function(xmlData, options) {
      options = Object.assign({}, defaultOptions, options);
      const tags = [];
      let tagFound = false;
      let reachedRoot = false;
      if (xmlData[0] === "\uFEFF") {
        xmlData = xmlData.substr(1);
      }
      for (let i = 0; i < xmlData.length; i++) {
        if (xmlData[i] === "<" && xmlData[i + 1] === "?") {
          i += 2;
          i = readPI(xmlData, i);
          if (i.err) return i;
        } else if (xmlData[i] === "<") {
          let tagStartPos = i;
          i++;
          if (xmlData[i] === "!") {
            i = readCommentAndCDATA(xmlData, i);
            continue;
          } else {
            let closingTag = false;
            if (xmlData[i] === "/") {
              closingTag = true;
              i++;
            }
            let tagName = "";
            for (; i < xmlData.length && xmlData[i] !== ">" && xmlData[i] !== " " && xmlData[i] !== "	" && xmlData[i] !== "\n" && xmlData[i] !== "\r"; i++) {
              tagName += xmlData[i];
            }
            tagName = tagName.trim();
            if (tagName[tagName.length - 1] === "/") {
              tagName = tagName.substring(0, tagName.length - 1);
              i--;
            }
            if (!validateTagName(tagName)) {
              let msg;
              if (tagName.trim().length === 0) {
                msg = "Invalid space after '<'.";
              } else {
                msg = "Tag '" + tagName + "' is an invalid name.";
              }
              return getErrorObject("InvalidTag", msg, getLineNumberForPosition(xmlData, i));
            }
            const result = readAttributeStr(xmlData, i);
            if (result === false) {
              return getErrorObject("InvalidAttr", "Attributes for '" + tagName + "' have open quote.", getLineNumberForPosition(xmlData, i));
            }
            let attrStr = result.value;
            i = result.index;
            if (attrStr[attrStr.length - 1] === "/") {
              const attrStrStart = i - attrStr.length;
              attrStr = attrStr.substring(0, attrStr.length - 1);
              const isValid = validateAttributeString(attrStr, options);
              if (isValid === true) {
                tagFound = true;
              } else {
                return getErrorObject(isValid.err.code, isValid.err.msg, getLineNumberForPosition(xmlData, attrStrStart + isValid.err.line));
              }
            } else if (closingTag) {
              if (!result.tagClosed) {
                return getErrorObject("InvalidTag", "Closing tag '" + tagName + "' doesn't have proper closing.", getLineNumberForPosition(xmlData, i));
              } else if (attrStr.trim().length > 0) {
                return getErrorObject("InvalidTag", "Closing tag '" + tagName + "' can't have attributes or invalid starting.", getLineNumberForPosition(xmlData, tagStartPos));
              } else if (tags.length === 0) {
                return getErrorObject("InvalidTag", "Closing tag '" + tagName + "' has not been opened.", getLineNumberForPosition(xmlData, tagStartPos));
              } else {
                const otg = tags.pop();
                if (tagName !== otg.tagName) {
                  let openPos = getLineNumberForPosition(xmlData, otg.tagStartPos);
                  return getErrorObject(
                    "InvalidTag",
                    "Expected closing tag '" + otg.tagName + "' (opened in line " + openPos.line + ", col " + openPos.col + ") instead of closing tag '" + tagName + "'.",
                    getLineNumberForPosition(xmlData, tagStartPos)
                  );
                }
                if (tags.length == 0) {
                  reachedRoot = true;
                }
              }
            } else {
              const isValid = validateAttributeString(attrStr, options);
              if (isValid !== true) {
                return getErrorObject(isValid.err.code, isValid.err.msg, getLineNumberForPosition(xmlData, i - attrStr.length + isValid.err.line));
              }
              if (reachedRoot === true) {
                return getErrorObject("InvalidXml", "Multiple possible root nodes found.", getLineNumberForPosition(xmlData, i));
              } else if (options.unpairedTags.indexOf(tagName) !== -1) {
              } else {
                tags.push({ tagName, tagStartPos });
              }
              tagFound = true;
            }
            for (i++; i < xmlData.length; i++) {
              if (xmlData[i] === "<") {
                if (xmlData[i + 1] === "!") {
                  i++;
                  i = readCommentAndCDATA(xmlData, i);
                  continue;
                } else if (xmlData[i + 1] === "?") {
                  i = readPI(xmlData, ++i);
                  if (i.err) return i;
                } else {
                  break;
                }
              } else if (xmlData[i] === "&") {
                const afterAmp = validateAmpersand(xmlData, i);
                if (afterAmp == -1)
                  return getErrorObject("InvalidChar", "char '&' is not expected.", getLineNumberForPosition(xmlData, i));
                i = afterAmp;
              } else {
                if (reachedRoot === true && !isWhiteSpace(xmlData[i])) {
                  return getErrorObject("InvalidXml", "Extra text at the end", getLineNumberForPosition(xmlData, i));
                }
              }
            }
            if (xmlData[i] === "<") {
              i--;
            }
          }
        } else {
          if (isWhiteSpace(xmlData[i])) {
            continue;
          }
          return getErrorObject("InvalidChar", "char '" + xmlData[i] + "' is not expected.", getLineNumberForPosition(xmlData, i));
        }
      }
      if (!tagFound) {
        return getErrorObject("InvalidXml", "Start tag expected.", 1);
      } else if (tags.length == 1) {
        return getErrorObject("InvalidTag", "Unclosed tag '" + tags[0].tagName + "'.", getLineNumberForPosition(xmlData, tags[0].tagStartPos));
      } else if (tags.length > 0) {
        return getErrorObject("InvalidXml", "Invalid '" + JSON.stringify(tags.map((t) => t.tagName), null, 4).replace(/\r?\n/g, "") + "' found.", { line: 1, col: 1 });
      }
      return true;
    };
    function isWhiteSpace(char) {
      return char === " " || char === "	" || char === "\n" || char === "\r";
    }
    function readPI(xmlData, i) {
      const start = i;
      for (; i < xmlData.length; i++) {
        if (xmlData[i] == "?" || xmlData[i] == " ") {
          const tagname = xmlData.substr(start, i - start);
          if (i > 5 && tagname === "xml") {
            return getErrorObject("InvalidXml", "XML declaration allowed only at the start of the document.", getLineNumberForPosition(xmlData, i));
          } else if (xmlData[i] == "?" && xmlData[i + 1] == ">") {
            i++;
            break;
          } else {
            continue;
          }
        }
      }
      return i;
    }
    function readCommentAndCDATA(xmlData, i) {
      if (xmlData.length > i + 5 && xmlData[i + 1] === "-" && xmlData[i + 2] === "-") {
        for (i += 3; i < xmlData.length; i++) {
          if (xmlData[i] === "-" && xmlData[i + 1] === "-" && xmlData[i + 2] === ">") {
            i += 2;
            break;
          }
        }
      } else if (xmlData.length > i + 8 && xmlData[i + 1] === "D" && xmlData[i + 2] === "O" && xmlData[i + 3] === "C" && xmlData[i + 4] === "T" && xmlData[i + 5] === "Y" && xmlData[i + 6] === "P" && xmlData[i + 7] === "E") {
        let angleBracketsCount = 1;
        for (i += 8; i < xmlData.length; i++) {
          if (xmlData[i] === "<") {
            angleBracketsCount++;
          } else if (xmlData[i] === ">") {
            angleBracketsCount--;
            if (angleBracketsCount === 0) {
              break;
            }
          }
        }
      } else if (xmlData.length > i + 9 && xmlData[i + 1] === "[" && xmlData[i + 2] === "C" && xmlData[i + 3] === "D" && xmlData[i + 4] === "A" && xmlData[i + 5] === "T" && xmlData[i + 6] === "A" && xmlData[i + 7] === "[") {
        for (i += 8; i < xmlData.length; i++) {
          if (xmlData[i] === "]" && xmlData[i + 1] === "]" && xmlData[i + 2] === ">") {
            i += 2;
            break;
          }
        }
      }
      return i;
    }
    var doubleQuote = '"';
    var singleQuote = "'";
    function readAttributeStr(xmlData, i) {
      let attrStr = "";
      let startChar = "";
      let tagClosed = false;
      for (; i < xmlData.length; i++) {
        if (xmlData[i] === doubleQuote || xmlData[i] === singleQuote) {
          if (startChar === "") {
            startChar = xmlData[i];
          } else if (startChar !== xmlData[i]) {
          } else {
            startChar = "";
          }
        } else if (xmlData[i] === ">") {
          if (startChar === "") {
            tagClosed = true;
            break;
          }
        }
        attrStr += xmlData[i];
      }
      if (startChar !== "") {
        return false;
      }
      return {
        value: attrStr,
        index: i,
        tagClosed
      };
    }
    var validAttrStrRegxp = new RegExp(`(\\s*)([^\\s=]+)(\\s*=)?(\\s*(['"])(([\\s\\S])*?)\\5)?`, "g");
    function validateAttributeString(attrStr, options) {
      const matches = util.getAllMatches(attrStr, validAttrStrRegxp);
      const attrNames = {};
      for (let i = 0; i < matches.length; i++) {
        if (matches[i][1].length === 0) {
          return getErrorObject("InvalidAttr", "Attribute '" + matches[i][2] + "' has no space in starting.", getPositionFromMatch(matches[i]));
        } else if (matches[i][3] !== void 0 && matches[i][4] === void 0) {
          return getErrorObject("InvalidAttr", "Attribute '" + matches[i][2] + "' is without value.", getPositionFromMatch(matches[i]));
        } else if (matches[i][3] === void 0 && !options.allowBooleanAttributes) {
          return getErrorObject("InvalidAttr", "boolean attribute '" + matches[i][2] + "' is not allowed.", getPositionFromMatch(matches[i]));
        }
        const attrName = matches[i][2];
        if (!validateAttrName(attrName)) {
          return getErrorObject("InvalidAttr", "Attribute '" + attrName + "' is an invalid name.", getPositionFromMatch(matches[i]));
        }
        if (!attrNames.hasOwnProperty(attrName)) {
          attrNames[attrName] = 1;
        } else {
          return getErrorObject("InvalidAttr", "Attribute '" + attrName + "' is repeated.", getPositionFromMatch(matches[i]));
        }
      }
      return true;
    }
    function validateNumberAmpersand(xmlData, i) {
      let re = /\d/;
      if (xmlData[i] === "x") {
        i++;
        re = /[\da-fA-F]/;
      }
      for (; i < xmlData.length; i++) {
        if (xmlData[i] === ";")
          return i;
        if (!xmlData[i].match(re))
          break;
      }
      return -1;
    }
    function validateAmpersand(xmlData, i) {
      i++;
      if (xmlData[i] === ";")
        return -1;
      if (xmlData[i] === "#") {
        i++;
        return validateNumberAmpersand(xmlData, i);
      }
      let count = 0;
      for (; i < xmlData.length; i++, count++) {
        if (xmlData[i].match(/\w/) && count < 20)
          continue;
        if (xmlData[i] === ";")
          break;
        return -1;
      }
      return i;
    }
    function getErrorObject(code, message, lineNumber) {
      return {
        err: {
          code,
          msg: message,
          line: lineNumber.line || lineNumber,
          col: lineNumber.col
        }
      };
    }
    function validateAttrName(attrName) {
      return util.isName(attrName);
    }
    function validateTagName(tagname) {
      return util.isName(tagname);
    }
    function getLineNumberForPosition(xmlData, index) {
      const lines = xmlData.substring(0, index).split(/\r?\n/);
      return {
        line: lines.length,
        // column number is last line's length + 1, because column numbering starts at 1:
        col: lines[lines.length - 1].length + 1
      };
    }
    function getPositionFromMatch(match) {
      return match.startIndex + match[1].length;
    }
  }
});

// ../node_modules/fast-xml-parser/src/xmlparser/OptionsBuilder.js
var require_OptionsBuilder = __commonJS({
  "../node_modules/fast-xml-parser/src/xmlparser/OptionsBuilder.js"(exports) {
    var { DANGEROUS_PROPERTY_NAMES, criticalProperties } = require_util();
    var defaultOnDangerousProperty = (name) => {
      if (DANGEROUS_PROPERTY_NAMES.includes(name)) {
        return "__" + name;
      }
      return name;
    };
    var defaultOptions = {
      preserveOrder: false,
      attributeNamePrefix: "@_",
      attributesGroupName: false,
      textNodeName: "#text",
      ignoreAttributes: true,
      removeNSPrefix: false,
      // remove NS from tag name or attribute name if true
      allowBooleanAttributes: false,
      //a tag can have attributes without any value
      //ignoreRootElement : false,
      parseTagValue: true,
      parseAttributeValue: false,
      trimValues: true,
      //Trim string values of tag and attributes
      cdataPropName: false,
      numberParseOptions: {
        hex: true,
        leadingZeros: true,
        eNotation: true
      },
      tagValueProcessor: function(tagName, val) {
        return val;
      },
      attributeValueProcessor: function(attrName, val) {
        return val;
      },
      stopNodes: [],
      //nested tags will not be parsed even for errors
      alwaysCreateTextNode: false,
      isArray: () => false,
      commentPropName: false,
      unpairedTags: [],
      processEntities: true,
      htmlEntities: false,
      ignoreDeclaration: false,
      ignorePiTags: false,
      transformTagName: false,
      transformAttributeName: false,
      updateTag: function(tagName, jPath, attrs) {
        return tagName;
      },
      // skipEmptyListItem: false
      captureMetaData: false,
      maxNestedTags: 100,
      strictReservedNames: true,
      onDangerousProperty: defaultOnDangerousProperty
    };
    function validatePropertyName(propertyName, optionName) {
      if (typeof propertyName !== "string") {
        return;
      }
      const normalized = propertyName.toLowerCase();
      if (DANGEROUS_PROPERTY_NAMES.some((dangerous) => normalized === dangerous.toLowerCase())) {
        throw new Error(
          `[SECURITY] Invalid ${optionName}: "${propertyName}" is a reserved JavaScript keyword that could cause prototype pollution`
        );
      }
      if (criticalProperties.some((dangerous) => normalized === dangerous.toLowerCase())) {
        throw new Error(
          `[SECURITY] Invalid ${optionName}: "${propertyName}" is a reserved JavaScript keyword that could cause prototype pollution`
        );
      }
    }
    function normalizeProcessEntities(value) {
      if (typeof value === "boolean") {
        return {
          enabled: value,
          // true or false
          maxEntitySize: 1e4,
          maxExpansionDepth: 10,
          maxTotalExpansions: 1e3,
          maxExpandedLength: 1e5,
          allowedTags: null,
          tagFilter: null
        };
      }
      if (typeof value === "object" && value !== null) {
        return {
          enabled: value.enabled !== false,
          maxEntitySize: Math.max(1, value.maxEntitySize ?? 1e4),
          maxExpansionDepth: Math.max(1, value.maxExpansionDepth ?? 1e4),
          maxTotalExpansions: Math.max(1, value.maxTotalExpansions ?? Infinity),
          maxExpandedLength: Math.max(1, value.maxExpandedLength ?? 1e5),
          maxEntityCount: Math.max(1, value.maxEntityCount ?? 1e3),
          allowedTags: value.allowedTags ?? null,
          tagFilter: value.tagFilter ?? null
        };
      }
      return normalizeProcessEntities(true);
    }
    var buildOptions = function(options) {
      const built = Object.assign({}, defaultOptions, options);
      const propertyNameOptions = [
        { value: built.attributeNamePrefix, name: "attributeNamePrefix" },
        { value: built.attributesGroupName, name: "attributesGroupName" },
        { value: built.textNodeName, name: "textNodeName" },
        { value: built.cdataPropName, name: "cdataPropName" },
        { value: built.commentPropName, name: "commentPropName" }
      ];
      for (const { value, name } of propertyNameOptions) {
        if (value) {
          validatePropertyName(value, name);
        }
      }
      if (built.onDangerousProperty === null) {
        built.onDangerousProperty = defaultOnDangerousProperty;
      }
      built.processEntities = normalizeProcessEntities(built.processEntities);
      return built;
    };
    exports.buildOptions = buildOptions;
    exports.defaultOptions = defaultOptions;
  }
});

// ../node_modules/fast-xml-parser/src/xmlparser/xmlNode.js
var require_xmlNode = __commonJS({
  "../node_modules/fast-xml-parser/src/xmlparser/xmlNode.js"(exports, module) {
    "use strict";
    var XmlNode = class {
      constructor(tagname) {
        this.tagname = tagname;
        this.child = [];
        this[":@"] = {};
      }
      add(key, val) {
        if (key === "__proto__") key = "#__proto__";
        this.child.push({ [key]: val });
      }
      addChild(node) {
        if (node.tagname === "__proto__") node.tagname = "#__proto__";
        if (node[":@"] && Object.keys(node[":@"]).length > 0) {
          this.child.push({ [node.tagname]: node.child, [":@"]: node[":@"] });
        } else {
          this.child.push({ [node.tagname]: node.child });
        }
      }
    };
    module.exports = XmlNode;
  }
});

// ../node_modules/fast-xml-parser/src/xmlparser/DocTypeReader.js
var require_DocTypeReader = __commonJS({
  "../node_modules/fast-xml-parser/src/xmlparser/DocTypeReader.js"(exports, module) {
    var util = require_util();
    var DocTypeReader = class {
      constructor(options) {
        this.suppressValidationErr = !options;
        this.options = options || {};
      }
      readDocType(xmlData, i) {
        const entities = /* @__PURE__ */ Object.create(null);
        let entityCount = 0;
        if (xmlData[i + 3] === "O" && xmlData[i + 4] === "C" && xmlData[i + 5] === "T" && xmlData[i + 6] === "Y" && xmlData[i + 7] === "P" && xmlData[i + 8] === "E") {
          i = i + 9;
          let angleBracketsCount = 1;
          let hasBody = false, comment = false;
          let exp = "";
          for (; i < xmlData.length; i++) {
            if (xmlData[i] === "<" && !comment) {
              if (hasBody && hasSeq(xmlData, "!ENTITY", i)) {
                i += 7;
                let entityName, val;
                [entityName, val, i] = this.readEntityExp(xmlData, i + 1, this.suppressValidationErr);
                if (val.indexOf("&") === -1) {
                  if (this.options.enabled !== false && this.options.maxEntityCount != null && entityCount >= this.options.maxEntityCount) {
                    throw new Error(
                      `Entity count (${entityCount + 1}) exceeds maximum allowed (${this.options.maxEntityCount})`
                    );
                  }
                  const escaped = entityName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                  entities[entityName] = {
                    regx: RegExp(`&${escaped};`, "g"),
                    val
                  };
                  entityCount++;
                }
              } else if (hasBody && hasSeq(xmlData, "!ELEMENT", i)) {
                i += 8;
                const { index } = this.readElementExp(xmlData, i + 1);
                i = index;
              } else if (hasBody && hasSeq(xmlData, "!ATTLIST", i)) {
                i += 8;
              } else if (hasBody && hasSeq(xmlData, "!NOTATION", i)) {
                i += 9;
                const { index } = this.readNotationExp(xmlData, i + 1, this.suppressValidationErr);
                i = index;
              } else if (hasSeq(xmlData, "!--", i)) {
                comment = true;
              } else {
                throw new Error(`Invalid DOCTYPE`);
              }
              angleBracketsCount++;
              exp = "";
            } else if (xmlData[i] === ">") {
              if (comment) {
                if (xmlData[i - 1] === "-" && xmlData[i - 2] === "-") {
                  comment = false;
                  angleBracketsCount--;
                }
              } else {
                angleBracketsCount--;
              }
              if (angleBracketsCount === 0) {
                break;
              }
            } else if (xmlData[i] === "[") {
              hasBody = true;
            } else {
              exp += xmlData[i];
            }
          }
          if (angleBracketsCount !== 0) {
            throw new Error(`Unclosed DOCTYPE`);
          }
        } else {
          throw new Error(`Invalid Tag instead of DOCTYPE`);
        }
        return { entities, i };
      }
      readEntityExp(xmlData, i) {
        i = skipWhitespace(xmlData, i);
        let entityName = "";
        while (i < xmlData.length && !/\s/.test(xmlData[i]) && xmlData[i] !== '"' && xmlData[i] !== "'") {
          entityName += xmlData[i];
          i++;
        }
        validateEntityName(entityName);
        i = skipWhitespace(xmlData, i);
        if (!this.suppressValidationErr) {
          if (xmlData.substring(i, i + 6).toUpperCase() === "SYSTEM") {
            throw new Error("External entities are not supported");
          } else if (xmlData[i] === "%") {
            throw new Error("Parameter entities are not supported");
          }
        }
        let entityValue = "";
        [i, entityValue] = this.readIdentifierVal(xmlData, i, "entity");
        if (this.options.enabled !== false && this.options.maxEntitySize != null && entityValue.length > this.options.maxEntitySize) {
          throw new Error(
            `Entity "${entityName}" size (${entityValue.length}) exceeds maximum allowed size (${this.options.maxEntitySize})`
          );
        }
        i--;
        return [entityName, entityValue, i];
      }
      readNotationExp(xmlData, i) {
        i = skipWhitespace(xmlData, i);
        let notationName = "";
        while (i < xmlData.length && !/\s/.test(xmlData[i])) {
          notationName += xmlData[i];
          i++;
        }
        !this.suppressValidationErr && validateEntityName(notationName);
        i = skipWhitespace(xmlData, i);
        const identifierType = xmlData.substring(i, i + 6).toUpperCase();
        if (!this.suppressValidationErr && identifierType !== "SYSTEM" && identifierType !== "PUBLIC") {
          throw new Error(`Expected SYSTEM or PUBLIC, found "${identifierType}"`);
        }
        i += identifierType.length;
        i = skipWhitespace(xmlData, i);
        let publicIdentifier = null;
        let systemIdentifier = null;
        if (identifierType === "PUBLIC") {
          [i, publicIdentifier] = this.readIdentifierVal(xmlData, i, "publicIdentifier");
          i = skipWhitespace(xmlData, i);
          if (xmlData[i] === '"' || xmlData[i] === "'") {
            [i, systemIdentifier] = this.readIdentifierVal(xmlData, i, "systemIdentifier");
          }
        } else if (identifierType === "SYSTEM") {
          [i, systemIdentifier] = this.readIdentifierVal(xmlData, i, "systemIdentifier");
          if (!this.suppressValidationErr && !systemIdentifier) {
            throw new Error("Missing mandatory system identifier for SYSTEM notation");
          }
        }
        return { notationName, publicIdentifier, systemIdentifier, index: --i };
      }
      readIdentifierVal(xmlData, i, type) {
        let identifierVal = "";
        const startChar = xmlData[i];
        if (startChar !== '"' && startChar !== "'") {
          throw new Error(`Expected quoted string, found "${startChar}"`);
        }
        i++;
        while (i < xmlData.length && xmlData[i] !== startChar) {
          identifierVal += xmlData[i];
          i++;
        }
        if (xmlData[i] !== startChar) {
          throw new Error(`Unterminated ${type} value`);
        }
        i++;
        return [i, identifierVal];
      }
      readElementExp(xmlData, i) {
        i = skipWhitespace(xmlData, i);
        let elementName = "";
        while (i < xmlData.length && !/\s/.test(xmlData[i])) {
          elementName += xmlData[i];
          i++;
        }
        if (!this.suppressValidationErr && !util.isName(elementName)) {
          throw new Error(`Invalid element name: "${elementName}"`);
        }
        i = skipWhitespace(xmlData, i);
        let contentModel = "";
        if (xmlData[i] === "E" && hasSeq(xmlData, "MPTY", i)) {
          i += 4;
        } else if (xmlData[i] === "A" && hasSeq(xmlData, "NY", i)) {
          i += 2;
        } else if (xmlData[i] === "(") {
          i++;
          while (i < xmlData.length && xmlData[i] !== ")") {
            contentModel += xmlData[i];
            i++;
          }
          if (xmlData[i] !== ")") {
            throw new Error("Unterminated content model");
          }
        } else if (!this.suppressValidationErr) {
          throw new Error(`Invalid Element Expression, found "${xmlData[i]}"`);
        }
        return {
          elementName,
          contentModel: contentModel.trim(),
          index: i
        };
      }
      readAttlistExp(xmlData, i) {
        i = skipWhitespace(xmlData, i);
        let elementName = "";
        while (i < xmlData.length && !/\s/.test(xmlData[i])) {
          elementName += xmlData[i];
          i++;
        }
        validateEntityName(elementName);
        i = skipWhitespace(xmlData, i);
        let attributeName = "";
        while (i < xmlData.length && !/\s/.test(xmlData[i])) {
          attributeName += xmlData[i];
          i++;
        }
        if (!validateEntityName(attributeName)) {
          throw new Error(`Invalid attribute name: "${attributeName}"`);
        }
        i = skipWhitespace(xmlData, i);
        let attributeType = "";
        if (xmlData.substring(i, i + 8).toUpperCase() === "NOTATION") {
          attributeType = "NOTATION";
          i += 8;
          i = skipWhitespace(xmlData, i);
          if (xmlData[i] !== "(") {
            throw new Error(`Expected '(', found "${xmlData[i]}"`);
          }
          i++;
          let allowedNotations = [];
          while (i < xmlData.length && xmlData[i] !== ")") {
            let notation = "";
            while (i < xmlData.length && xmlData[i] !== "|" && xmlData[i] !== ")") {
              notation += xmlData[i];
              i++;
            }
            notation = notation.trim();
            if (!validateEntityName(notation)) {
              throw new Error(`Invalid notation name: "${notation}"`);
            }
            allowedNotations.push(notation);
            if (xmlData[i] === "|") {
              i++;
              i = skipWhitespace(xmlData, i);
            }
          }
          if (xmlData[i] !== ")") {
            throw new Error("Unterminated list of notations");
          }
          i++;
          attributeType += " (" + allowedNotations.join("|") + ")";
        } else {
          while (i < xmlData.length && !/\s/.test(xmlData[i])) {
            attributeType += xmlData[i];
            i++;
          }
          const validTypes = ["CDATA", "ID", "IDREF", "IDREFS", "ENTITY", "ENTITIES", "NMTOKEN", "NMTOKENS"];
          if (!this.suppressValidationErr && !validTypes.includes(attributeType.toUpperCase())) {
            throw new Error(`Invalid attribute type: "${attributeType}"`);
          }
        }
        i = skipWhitespace(xmlData, i);
        let defaultValue = "";
        if (xmlData.substring(i, i + 8).toUpperCase() === "#REQUIRED") {
          defaultValue = "#REQUIRED";
          i += 8;
        } else if (xmlData.substring(i, i + 7).toUpperCase() === "#IMPLIED") {
          defaultValue = "#IMPLIED";
          i += 7;
        } else {
          [i, defaultValue] = this.readIdentifierVal(xmlData, i, "ATTLIST");
        }
        return {
          elementName,
          attributeName,
          attributeType,
          defaultValue,
          index: i
        };
      }
    };
    var skipWhitespace = (data, index) => {
      while (index < data.length && /\s/.test(data[index])) {
        index++;
      }
      return index;
    };
    function hasSeq(data, seq, i) {
      for (let j = 0; j < seq.length; j++) {
        if (seq[j] !== data[i + j + 1]) return false;
      }
      return true;
    }
    function validateEntityName(name) {
      if (util.isName(name))
        return name;
      else
        throw new Error(`Invalid entity name ${name}`);
    }
    module.exports = DocTypeReader;
  }
});

// ../node_modules/strnum/strnum.js
var require_strnum = __commonJS({
  "../node_modules/strnum/strnum.js"(exports, module) {
    var hexRegex = /^[-+]?0x[a-fA-F0-9]+$/;
    var numRegex = /^([\-\+])?(0*)([0-9]*(\.[0-9]*)?)$/;
    var consider = {
      hex: true,
      // oct: false,
      leadingZeros: true,
      decimalPoint: ".",
      eNotation: true
      //skipLike: /regex/
    };
    function toNumber(str, options = {}) {
      options = Object.assign({}, consider, options);
      if (!str || typeof str !== "string") return str;
      let trimmedStr = str.trim();
      if (options.skipLike !== void 0 && options.skipLike.test(trimmedStr)) return str;
      else if (str === "0") return 0;
      else if (options.hex && hexRegex.test(trimmedStr)) {
        return parse_int(trimmedStr, 16);
      } else if (trimmedStr.search(/[eE]/) !== -1) {
        const notation = trimmedStr.match(/^([-\+])?(0*)([0-9]*(\.[0-9]*)?[eE][-\+]?[0-9]+)$/);
        if (notation) {
          if (options.leadingZeros) {
            trimmedStr = (notation[1] || "") + notation[3];
          } else {
            if (notation[2] === "0" && notation[3][0] === ".") {
            } else {
              return str;
            }
          }
          return options.eNotation ? Number(trimmedStr) : str;
        } else {
          return str;
        }
      } else {
        const match = numRegex.exec(trimmedStr);
        if (match) {
          const sign = match[1];
          const leadingZeros = match[2];
          let numTrimmedByZeros = trimZeros(match[3]);
          if (!options.leadingZeros && leadingZeros.length > 0 && sign && trimmedStr[2] !== ".") return str;
          else if (!options.leadingZeros && leadingZeros.length > 0 && !sign && trimmedStr[1] !== ".") return str;
          else if (options.leadingZeros && leadingZeros === str) return 0;
          else {
            const num = Number(trimmedStr);
            const numStr = "" + num;
            if (numStr.search(/[eE]/) !== -1) {
              if (options.eNotation) return num;
              else return str;
            } else if (trimmedStr.indexOf(".") !== -1) {
              if (numStr === "0" && numTrimmedByZeros === "") return num;
              else if (numStr === numTrimmedByZeros) return num;
              else if (sign && numStr === "-" + numTrimmedByZeros) return num;
              else return str;
            }
            if (leadingZeros) {
              return numTrimmedByZeros === numStr || sign + numTrimmedByZeros === numStr ? num : str;
            } else {
              return trimmedStr === numStr || trimmedStr === sign + numStr ? num : str;
            }
          }
        } else {
          return str;
        }
      }
    }
    function trimZeros(numStr) {
      if (numStr && numStr.indexOf(".") !== -1) {
        numStr = numStr.replace(/0+$/, "");
        if (numStr === ".") numStr = "0";
        else if (numStr[0] === ".") numStr = "0" + numStr;
        else if (numStr[numStr.length - 1] === ".") numStr = numStr.substr(0, numStr.length - 1);
        return numStr;
      }
      return numStr;
    }
    function parse_int(numStr, base) {
      if (parseInt) return parseInt(numStr, base);
      else if (Number.parseInt) return Number.parseInt(numStr, base);
      else if (window && window.parseInt) return window.parseInt(numStr, base);
      else throw new Error("parseInt, Number.parseInt, window.parseInt are not supported");
    }
    module.exports = toNumber;
  }
});

// ../node_modules/fast-xml-parser/src/ignoreAttributes.js
var require_ignoreAttributes = __commonJS({
  "../node_modules/fast-xml-parser/src/ignoreAttributes.js"(exports, module) {
    function getIgnoreAttributesFn(ignoreAttributes) {
      if (typeof ignoreAttributes === "function") {
        return ignoreAttributes;
      }
      if (Array.isArray(ignoreAttributes)) {
        return (attrName) => {
          for (const pattern of ignoreAttributes) {
            if (typeof pattern === "string" && attrName === pattern) {
              return true;
            }
            if (pattern instanceof RegExp && pattern.test(attrName)) {
              return true;
            }
          }
        };
      }
      return () => false;
    }
    module.exports = getIgnoreAttributesFn;
  }
});

// ../node_modules/fast-xml-parser/src/xmlparser/OrderedObjParser.js
var require_OrderedObjParser = __commonJS({
  "../node_modules/fast-xml-parser/src/xmlparser/OrderedObjParser.js"(exports, module) {
    "use strict";
    var util = require_util();
    var xmlNode = require_xmlNode();
    var DocTypeReader = require_DocTypeReader();
    var toNumber = require_strnum();
    var getIgnoreAttributesFn = require_ignoreAttributes();
    var OrderedObjParser = class {
      constructor(options) {
        this.options = options;
        this.currentNode = null;
        this.tagsNodeStack = [];
        this.docTypeEntities = {};
        this.lastEntities = {
          "apos": { regex: /&(apos|#39|#x27);/g, val: "'" },
          "gt": { regex: /&(gt|#62|#x3E);/g, val: ">" },
          "lt": { regex: /&(lt|#60|#x3C);/g, val: "<" },
          "quot": { regex: /&(quot|#34|#x22);/g, val: '"' }
        };
        this.ampEntity = { regex: /&(amp|#38|#x26);/g, val: "&" };
        this.htmlEntities = {
          "space": { regex: /&(nbsp|#160);/g, val: " " },
          // "lt" : { regex: /&(lt|#60);/g, val: "<" },
          // "gt" : { regex: /&(gt|#62);/g, val: ">" },
          // "amp" : { regex: /&(amp|#38);/g, val: "&" },
          // "quot" : { regex: /&(quot|#34);/g, val: "\"" },
          // "apos" : { regex: /&(apos|#39);/g, val: "'" },
          "cent": { regex: /&(cent|#162);/g, val: "\xA2" },
          "pound": { regex: /&(pound|#163);/g, val: "\xA3" },
          "yen": { regex: /&(yen|#165);/g, val: "\xA5" },
          "euro": { regex: /&(euro|#8364);/g, val: "\u20AC" },
          "copyright": { regex: /&(copy|#169);/g, val: "\xA9" },
          "reg": { regex: /&(reg|#174);/g, val: "\xAE" },
          "inr": { regex: /&(inr|#8377);/g, val: "\u20B9" },
          "num_dec": { regex: /&#([0-9]{1,7});/g, val: (_, str) => fromCodePoint(str, 10, "&#") },
          "num_hex": { regex: /&#x([0-9a-fA-F]{1,6});/g, val: (_, str) => fromCodePoint(str, 16, "&#x") }
        };
        this.addExternalEntities = addExternalEntities;
        this.parseXml = parseXml;
        this.parseTextData = parseTextData;
        this.resolveNameSpace = resolveNameSpace;
        this.buildAttributesMap = buildAttributesMap;
        this.isItStopNode = isItStopNode;
        this.replaceEntitiesValue = replaceEntitiesValue;
        this.readStopNodeData = readStopNodeData;
        this.saveTextToParentTag = saveTextToParentTag;
        this.addChild = addChild;
        this.ignoreAttributesFn = getIgnoreAttributesFn(this.options.ignoreAttributes);
        this.entityExpansionCount = 0;
        this.currentExpandedLength = 0;
        if (this.options.stopNodes && this.options.stopNodes.length > 0) {
          this.stopNodesExact = /* @__PURE__ */ new Set();
          this.stopNodesWildcard = /* @__PURE__ */ new Set();
          for (let i = 0; i < this.options.stopNodes.length; i++) {
            const stopNodeExp = this.options.stopNodes[i];
            if (typeof stopNodeExp !== "string") continue;
            if (stopNodeExp.startsWith("*.")) {
              this.stopNodesWildcard.add(stopNodeExp.substring(2));
            } else {
              this.stopNodesExact.add(stopNodeExp);
            }
          }
        }
      }
    };
    function addExternalEntities(externalEntities) {
      const entKeys = Object.keys(externalEntities);
      for (let i = 0; i < entKeys.length; i++) {
        const ent = entKeys[i];
        const escaped = ent.replace(/[.\-+*:]/g, "\\.");
        this.lastEntities[ent] = {
          regex: new RegExp("&" + escaped + ";", "g"),
          val: externalEntities[ent]
        };
      }
    }
    function parseTextData(val, tagName, jPath, dontTrim, hasAttributes, isLeafNode, escapeEntities) {
      if (val !== void 0) {
        if (this.options.trimValues && !dontTrim) {
          val = val.trim();
        }
        if (val.length > 0) {
          if (!escapeEntities) val = this.replaceEntitiesValue(val, tagName, jPath);
          const newval = this.options.tagValueProcessor(tagName, val, jPath, hasAttributes, isLeafNode);
          if (newval === null || newval === void 0) {
            return val;
          } else if (typeof newval !== typeof val || newval !== val) {
            return newval;
          } else if (this.options.trimValues) {
            return parseValue(val, this.options.parseTagValue, this.options.numberParseOptions);
          } else {
            const trimmedVal = val.trim();
            if (trimmedVal === val) {
              return parseValue(val, this.options.parseTagValue, this.options.numberParseOptions);
            } else {
              return val;
            }
          }
        }
      }
    }
    function resolveNameSpace(tagname) {
      if (this.options.removeNSPrefix) {
        const tags = tagname.split(":");
        const prefix = tagname.charAt(0) === "/" ? "/" : "";
        if (tags[0] === "xmlns") {
          return "";
        }
        if (tags.length === 2) {
          tagname = prefix + tags[1];
        }
      }
      return tagname;
    }
    var attrsRegx = new RegExp(`([^\\s=]+)\\s*(=\\s*(['"])([\\s\\S]*?)\\3)?`, "gm");
    function buildAttributesMap(attrStr, jPath, tagName) {
      if (this.options.ignoreAttributes !== true && typeof attrStr === "string") {
        const matches = util.getAllMatches(attrStr, attrsRegx);
        const len = matches.length;
        const attrs = {};
        for (let i = 0; i < len; i++) {
          const attrName = this.resolveNameSpace(matches[i][1]);
          if (this.ignoreAttributesFn(attrName, jPath)) {
            continue;
          }
          let oldVal = matches[i][4];
          let aName = this.options.attributeNamePrefix + attrName;
          if (attrName.length) {
            if (this.options.transformAttributeName) {
              aName = this.options.transformAttributeName(aName);
            }
            aName = sanitizeName(aName, this.options);
            if (oldVal !== void 0) {
              if (this.options.trimValues) {
                oldVal = oldVal.trim();
              }
              oldVal = this.replaceEntitiesValue(oldVal, tagName, jPath);
              const newVal = this.options.attributeValueProcessor(attrName, oldVal, jPath);
              if (newVal === null || newVal === void 0) {
                attrs[aName] = oldVal;
              } else if (typeof newVal !== typeof oldVal || newVal !== oldVal) {
                attrs[aName] = newVal;
              } else {
                attrs[aName] = parseValue(
                  oldVal,
                  this.options.parseAttributeValue,
                  this.options.numberParseOptions
                );
              }
            } else if (this.options.allowBooleanAttributes) {
              attrs[aName] = true;
            }
          }
        }
        if (!Object.keys(attrs).length) {
          return;
        }
        if (this.options.attributesGroupName) {
          const attrCollection = {};
          attrCollection[this.options.attributesGroupName] = attrs;
          return attrCollection;
        }
        return attrs;
      }
    }
    var parseXml = function(xmlData) {
      xmlData = xmlData.replace(/\r\n?/g, "\n");
      const xmlObj = new xmlNode("!xml");
      let currentNode = xmlObj;
      let textData = "";
      let jPath = "";
      this.entityExpansionCount = 0;
      this.currentExpandedLength = 0;
      const docTypeReader = new DocTypeReader(this.options.processEntities);
      for (let i = 0; i < xmlData.length; i++) {
        const ch = xmlData[i];
        if (ch === "<") {
          if (xmlData[i + 1] === "/") {
            const closeIndex = findClosingIndex(xmlData, ">", i, "Closing Tag is not closed.");
            let tagName = xmlData.substring(i + 2, closeIndex).trim();
            if (this.options.removeNSPrefix) {
              const colonIndex = tagName.indexOf(":");
              if (colonIndex !== -1) {
                tagName = tagName.substr(colonIndex + 1);
              }
            }
            if (this.options.transformTagName) {
              tagName = this.options.transformTagName(tagName);
            }
            if (currentNode) {
              textData = this.saveTextToParentTag(textData, currentNode, jPath);
            }
            const lastTagName = jPath.substring(jPath.lastIndexOf(".") + 1);
            if (tagName && this.options.unpairedTags.indexOf(tagName) !== -1) {
              throw new Error(`Unpaired tag can not be used as closing tag: </${tagName}>`);
            }
            let propIndex = 0;
            if (lastTagName && this.options.unpairedTags.indexOf(lastTagName) !== -1) {
              propIndex = jPath.lastIndexOf(".", jPath.lastIndexOf(".") - 1);
              this.tagsNodeStack.pop();
            } else {
              propIndex = jPath.lastIndexOf(".");
            }
            jPath = jPath.substring(0, propIndex);
            currentNode = this.tagsNodeStack.pop();
            textData = "";
            i = closeIndex;
          } else if (xmlData[i + 1] === "?") {
            let tagData = readTagExp(xmlData, i, false, "?>");
            if (!tagData) throw new Error("Pi Tag is not closed.");
            textData = this.saveTextToParentTag(textData, currentNode, jPath);
            if (this.options.ignoreDeclaration && tagData.tagName === "?xml" || this.options.ignorePiTags) {
            } else {
              const childNode = new xmlNode(tagData.tagName);
              childNode.add(this.options.textNodeName, "");
              if (tagData.tagName !== tagData.tagExp && tagData.attrExpPresent) {
                childNode[":@"] = this.buildAttributesMap(tagData.tagExp, jPath, tagData.tagName);
              }
              this.addChild(currentNode, childNode, jPath, i);
            }
            i = tagData.closeIndex + 1;
          } else if (xmlData.substr(i + 1, 3) === "!--") {
            const endIndex = findClosingIndex(xmlData, "-->", i + 4, "Comment is not closed.");
            if (this.options.commentPropName) {
              const comment = xmlData.substring(i + 4, endIndex - 2);
              textData = this.saveTextToParentTag(textData, currentNode, jPath);
              currentNode.add(this.options.commentPropName, [{ [this.options.textNodeName]: comment }]);
            }
            i = endIndex;
          } else if (xmlData.substr(i + 1, 2) === "!D") {
            const result = docTypeReader.readDocType(xmlData, i);
            this.docTypeEntities = result.entities;
            i = result.i;
          } else if (xmlData.substr(i + 1, 2) === "![") {
            const closeIndex = findClosingIndex(xmlData, "]]>", i, "CDATA is not closed.") - 2;
            const tagExp = xmlData.substring(i + 9, closeIndex);
            textData = this.saveTextToParentTag(textData, currentNode, jPath);
            let val = this.parseTextData(tagExp, currentNode.tagname, jPath, true, false, true, true);
            if (val == void 0) val = "";
            if (this.options.cdataPropName) {
              currentNode.add(this.options.cdataPropName, [{ [this.options.textNodeName]: tagExp }]);
            } else {
              currentNode.add(this.options.textNodeName, val);
            }
            i = closeIndex + 2;
          } else {
            let result = readTagExp(xmlData, i, this.options.removeNSPrefix);
            let tagName = result.tagName;
            const rawTagName = result.rawTagName;
            let tagExp = result.tagExp;
            let attrExpPresent = result.attrExpPresent;
            let closeIndex = result.closeIndex;
            if (this.options.transformTagName) {
              const newTagName = this.options.transformTagName(tagName);
              if (tagExp === tagName) {
                tagExp = newTagName;
              }
              tagName = newTagName;
            }
            if (this.options.strictReservedNames && (tagName === this.options.commentPropName || tagName === this.options.cdataPropName || tagName === this.options.textNodeName || tagName === this.options.attributesGroupName)) {
              throw new Error(`Invalid tag name: ${tagName}`);
            }
            if (currentNode && textData) {
              if (currentNode.tagname !== "!xml") {
                textData = this.saveTextToParentTag(textData, currentNode, jPath, false);
              }
            }
            const lastTag = currentNode;
            if (lastTag && this.options.unpairedTags.indexOf(lastTag.tagname) !== -1) {
              currentNode = this.tagsNodeStack.pop();
              jPath = jPath.substring(0, jPath.lastIndexOf("."));
            }
            if (tagName !== xmlObj.tagname) {
              jPath += jPath ? "." + tagName : tagName;
            }
            const startIndex = i;
            if (this.isItStopNode(this.stopNodesExact, this.stopNodesWildcard, jPath, tagName)) {
              let tagContent = "";
              if (tagExp.length > 0 && tagExp.lastIndexOf("/") === tagExp.length - 1) {
                if (tagName[tagName.length - 1] === "/") {
                  tagName = tagName.substr(0, tagName.length - 1);
                  jPath = jPath.substr(0, jPath.length - 1);
                  tagExp = tagName;
                } else {
                  tagExp = tagExp.substr(0, tagExp.length - 1);
                }
                i = result.closeIndex;
              } else if (this.options.unpairedTags.indexOf(tagName) !== -1) {
                i = result.closeIndex;
              } else {
                const result2 = this.readStopNodeData(xmlData, rawTagName, closeIndex + 1);
                if (!result2) throw new Error(`Unexpected end of ${rawTagName}`);
                i = result2.i;
                tagContent = result2.tagContent;
              }
              const childNode = new xmlNode(tagName);
              if (tagName !== tagExp && attrExpPresent) {
                childNode[":@"] = this.buildAttributesMap(tagExp, jPath, tagName);
              }
              if (tagContent) {
                tagContent = this.parseTextData(tagContent, tagName, jPath, true, attrExpPresent, true, true);
              }
              jPath = jPath.substr(0, jPath.lastIndexOf("."));
              childNode.add(this.options.textNodeName, tagContent);
              this.addChild(currentNode, childNode, jPath, startIndex);
            } else {
              if (tagExp.length > 0 && tagExp.lastIndexOf("/") === tagExp.length - 1) {
                if (tagName[tagName.length - 1] === "/") {
                  tagName = tagName.substr(0, tagName.length - 1);
                  jPath = jPath.substr(0, jPath.length - 1);
                  tagExp = tagName;
                } else {
                  tagExp = tagExp.substr(0, tagExp.length - 1);
                }
                if (this.options.transformTagName) {
                  const newTagName = this.options.transformTagName(tagName);
                  if (tagExp === tagName) {
                    tagExp = newTagName;
                  }
                  tagName = newTagName;
                }
                const childNode = new xmlNode(tagName);
                if (tagName !== tagExp && attrExpPresent) {
                  childNode[":@"] = this.buildAttributesMap(tagExp, jPath, tagName);
                }
                this.addChild(currentNode, childNode, jPath, startIndex);
                jPath = jPath.substr(0, jPath.lastIndexOf("."));
              } else if (this.options.unpairedTags.indexOf(tagName) !== -1) {
                const childNode = new xmlNode(tagName);
                if (tagName !== tagExp && attrExpPresent) {
                  childNode[":@"] = this.buildAttributesMap(tagExp, jPath);
                }
                this.addChild(currentNode, childNode, jPath, startIndex);
                jPath = jPath.substr(0, jPath.lastIndexOf("."));
                i = result.closeIndex;
                continue;
              } else {
                const childNode = new xmlNode(tagName);
                if (this.tagsNodeStack.length > this.options.maxNestedTags) {
                  throw new Error("Maximum nested tags exceeded");
                }
                this.tagsNodeStack.push(currentNode);
                if (tagName !== tagExp && attrExpPresent) {
                  childNode[":@"] = this.buildAttributesMap(tagExp, jPath, tagName);
                }
                this.addChild(currentNode, childNode, jPath);
                currentNode = childNode;
              }
              textData = "";
              i = closeIndex;
            }
          }
        } else {
          textData += xmlData[i];
        }
      }
      return xmlObj.child;
    };
    function addChild(currentNode, childNode, jPath, startIndex) {
      if (!this.options.captureMetaData) startIndex = void 0;
      const result = this.options.updateTag(childNode.tagname, jPath, childNode[":@"]);
      if (result === false) {
      } else if (typeof result === "string") {
        childNode.tagname = result;
        currentNode.addChild(childNode, startIndex);
      } else {
        currentNode.addChild(childNode, startIndex);
      }
    }
    var replaceEntitiesValue = function(val, tagName, jPath) {
      if (val.indexOf("&") === -1) {
        return val;
      }
      const entityConfig = this.options.processEntities;
      if (!entityConfig.enabled) {
        return val;
      }
      if (entityConfig.allowedTags) {
        if (!entityConfig.allowedTags.includes(tagName)) {
          return val;
        }
      }
      if (entityConfig.tagFilter) {
        if (!entityConfig.tagFilter(tagName, jPath)) {
          return val;
        }
      }
      for (let entityName in this.docTypeEntities) {
        const entity = this.docTypeEntities[entityName];
        const matches = val.match(entity.regx);
        if (matches) {
          this.entityExpansionCount += matches.length;
          if (entityConfig.maxTotalExpansions && this.entityExpansionCount > entityConfig.maxTotalExpansions) {
            throw new Error(
              `Entity expansion limit exceeded: ${this.entityExpansionCount} > ${entityConfig.maxTotalExpansions}`
            );
          }
          const lengthBefore = val.length;
          val = val.replace(entity.regx, entity.val);
          if (entityConfig.maxExpandedLength) {
            this.currentExpandedLength += val.length - lengthBefore;
            if (this.currentExpandedLength > entityConfig.maxExpandedLength) {
              throw new Error(
                `Total expanded content size exceeded: ${this.currentExpandedLength} > ${entityConfig.maxExpandedLength}`
              );
            }
          }
        }
      }
      if (val.indexOf("&") === -1) return val;
      for (const entityName of Object.keys(this.lastEntities)) {
        const entity = this.lastEntities[entityName];
        const matches = val.match(entity.regex);
        if (matches) {
          this.entityExpansionCount += matches.length;
          if (entityConfig.maxTotalExpansions && this.entityExpansionCount > entityConfig.maxTotalExpansions) {
            throw new Error(
              `Entity expansion limit exceeded: ${this.entityExpansionCount} > ${entityConfig.maxTotalExpansions}`
            );
          }
        }
        val = val.replace(entity.regex, entity.val);
      }
      if (val.indexOf("&") === -1) return val;
      if (this.options.htmlEntities) {
        for (const entityName of Object.keys(this.htmlEntities)) {
          const entity = this.htmlEntities[entityName];
          const matches = val.match(entity.regex);
          if (matches) {
            this.entityExpansionCount += matches.length;
            if (entityConfig.maxTotalExpansions && this.entityExpansionCount > entityConfig.maxTotalExpansions) {
              throw new Error(
                `Entity expansion limit exceeded: ${this.entityExpansionCount} > ${entityConfig.maxTotalExpansions}`
              );
            }
          }
          val = val.replace(entity.regex, entity.val);
        }
      }
      val = val.replace(this.ampEntity.regex, this.ampEntity.val);
      return val;
    };
    function saveTextToParentTag(textData, parentNode, jPath, isLeafNode) {
      if (textData) {
        if (isLeafNode === void 0) isLeafNode = parentNode.child.length === 0;
        textData = this.parseTextData(
          textData,
          parentNode.tagname,
          jPath,
          false,
          parentNode[":@"] ? Object.keys(parentNode[":@"]).length !== 0 : false,
          isLeafNode
        );
        if (textData !== void 0 && textData !== "")
          parentNode.add(this.options.textNodeName, textData);
        textData = "";
      }
      return textData;
    }
    function isItStopNode(stopNodesExact, stopNodesWildcard, jPath, currentTagName) {
      if (stopNodesWildcard && stopNodesWildcard.has(currentTagName)) return true;
      if (stopNodesExact && stopNodesExact.has(jPath)) return true;
      return false;
    }
    function tagExpWithClosingIndex(xmlData, i, closingChar = ">") {
      let attrBoundary;
      let tagExp = "";
      for (let index = i; index < xmlData.length; index++) {
        let ch = xmlData[index];
        if (attrBoundary) {
          if (ch === attrBoundary) attrBoundary = "";
        } else if (ch === '"' || ch === "'") {
          attrBoundary = ch;
        } else if (ch === closingChar[0]) {
          if (closingChar[1]) {
            if (xmlData[index + 1] === closingChar[1]) {
              return {
                data: tagExp,
                index
              };
            }
          } else {
            return {
              data: tagExp,
              index
            };
          }
        } else if (ch === "	") {
          ch = " ";
        }
        tagExp += ch;
      }
    }
    function findClosingIndex(xmlData, str, i, errMsg) {
      const closingIndex = xmlData.indexOf(str, i);
      if (closingIndex === -1) {
        throw new Error(errMsg);
      } else {
        return closingIndex + str.length - 1;
      }
    }
    function readTagExp(xmlData, i, removeNSPrefix, closingChar = ">") {
      const result = tagExpWithClosingIndex(xmlData, i + 1, closingChar);
      if (!result) return;
      let tagExp = result.data;
      const closeIndex = result.index;
      const separatorIndex = tagExp.search(/\s/);
      let tagName = tagExp;
      let attrExpPresent = true;
      if (separatorIndex !== -1) {
        tagName = tagExp.substring(0, separatorIndex);
        tagExp = tagExp.substring(separatorIndex + 1).trimStart();
      }
      const rawTagName = tagName;
      if (removeNSPrefix) {
        const colonIndex = tagName.indexOf(":");
        if (colonIndex !== -1) {
          tagName = tagName.substr(colonIndex + 1);
          attrExpPresent = tagName !== result.data.substr(colonIndex + 1);
        }
      }
      return {
        tagName,
        tagExp,
        closeIndex,
        attrExpPresent,
        rawTagName
      };
    }
    function readStopNodeData(xmlData, tagName, i) {
      const startIndex = i;
      let openTagCount = 1;
      for (; i < xmlData.length; i++) {
        if (xmlData[i] === "<") {
          if (xmlData[i + 1] === "/") {
            const closeIndex = findClosingIndex(xmlData, ">", i, `${tagName} is not closed`);
            let closeTagName = xmlData.substring(i + 2, closeIndex).trim();
            if (closeTagName === tagName) {
              openTagCount--;
              if (openTagCount === 0) {
                return {
                  tagContent: xmlData.substring(startIndex, i),
                  i: closeIndex
                };
              }
            }
            i = closeIndex;
          } else if (xmlData[i + 1] === "?") {
            const closeIndex = findClosingIndex(xmlData, "?>", i + 1, "StopNode is not closed.");
            i = closeIndex;
          } else if (xmlData.substr(i + 1, 3) === "!--") {
            const closeIndex = findClosingIndex(xmlData, "-->", i + 3, "StopNode is not closed.");
            i = closeIndex;
          } else if (xmlData.substr(i + 1, 2) === "![") {
            const closeIndex = findClosingIndex(xmlData, "]]>", i, "StopNode is not closed.") - 2;
            i = closeIndex;
          } else {
            const tagData = readTagExp(xmlData, i, ">");
            if (tagData) {
              const openTagName = tagData && tagData.tagName;
              if (openTagName === tagName && tagData.tagExp[tagData.tagExp.length - 1] !== "/") {
                openTagCount++;
              }
              i = tagData.closeIndex;
            }
          }
        }
      }
    }
    function parseValue(val, shouldParse, options) {
      if (shouldParse && typeof val === "string") {
        const newval = val.trim();
        if (newval === "true") return true;
        else if (newval === "false") return false;
        else return toNumber(val, options);
      } else {
        if (util.isExist(val)) {
          return val;
        } else {
          return "";
        }
      }
    }
    function fromCodePoint(str, base, prefix) {
      const codePoint = Number.parseInt(str, base);
      if (codePoint >= 0 && codePoint <= 1114111) {
        return String.fromCodePoint(codePoint);
      } else {
        return prefix + str + ";";
      }
    }
    function sanitizeName(name, options) {
      if (util.criticalProperties.includes(name)) {
        throw new Error(`[SECURITY] Invalid name: "${name}" is a reserved JavaScript keyword that could cause prototype pollution`);
      } else if (util.DANGEROUS_PROPERTY_NAMES.includes(name)) {
        return options.onDangerousProperty(name);
      }
      return name;
    }
    module.exports = OrderedObjParser;
  }
});

// ../node_modules/fast-xml-parser/src/xmlparser/node2json.js
var require_node2json = __commonJS({
  "../node_modules/fast-xml-parser/src/xmlparser/node2json.js"(exports) {
    "use strict";
    function prettify(node, options) {
      return compress(node, options);
    }
    function compress(arr, options, jPath) {
      let text;
      const compressedObj = {};
      for (let i = 0; i < arr.length; i++) {
        const tagObj = arr[i];
        const property = propName(tagObj);
        let newJpath = "";
        if (jPath === void 0) newJpath = property;
        else newJpath = jPath + "." + property;
        if (property === options.textNodeName) {
          if (text === void 0) text = tagObj[property];
          else text += "" + tagObj[property];
        } else if (property === void 0) {
          continue;
        } else if (tagObj[property]) {
          let val = compress(tagObj[property], options, newJpath);
          const isLeaf = isLeafTag(val, options);
          if (tagObj[":@"]) {
            assignAttributes(val, tagObj[":@"], newJpath, options);
          } else if (Object.keys(val).length === 1 && val[options.textNodeName] !== void 0 && !options.alwaysCreateTextNode) {
            val = val[options.textNodeName];
          } else if (Object.keys(val).length === 0) {
            if (options.alwaysCreateTextNode) val[options.textNodeName] = "";
            else val = "";
          }
          if (compressedObj[property] !== void 0 && compressedObj.hasOwnProperty(property)) {
            if (!Array.isArray(compressedObj[property])) {
              compressedObj[property] = [compressedObj[property]];
            }
            compressedObj[property].push(val);
          } else {
            if (options.isArray(property, newJpath, isLeaf)) {
              compressedObj[property] = [val];
            } else {
              compressedObj[property] = val;
            }
          }
        }
      }
      if (typeof text === "string") {
        if (text.length > 0) compressedObj[options.textNodeName] = text;
      } else if (text !== void 0) compressedObj[options.textNodeName] = text;
      return compressedObj;
    }
    function propName(obj) {
      const keys = Object.keys(obj);
      for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        if (key !== ":@") return key;
      }
    }
    function assignAttributes(obj, attrMap, jpath, options) {
      if (attrMap) {
        const keys = Object.keys(attrMap);
        const len = keys.length;
        for (let i = 0; i < len; i++) {
          const atrrName = keys[i];
          if (options.isArray(atrrName, jpath + "." + atrrName, true, true)) {
            obj[atrrName] = [attrMap[atrrName]];
          } else {
            obj[atrrName] = attrMap[atrrName];
          }
        }
      }
    }
    function isLeafTag(obj, options) {
      const { textNodeName } = options;
      const propCount = Object.keys(obj).length;
      if (propCount === 0) {
        return true;
      }
      if (propCount === 1 && (obj[textNodeName] || typeof obj[textNodeName] === "boolean" || obj[textNodeName] === 0)) {
        return true;
      }
      return false;
    }
    exports.prettify = prettify;
  }
});

// ../node_modules/fast-xml-parser/src/xmlparser/XMLParser.js
var require_XMLParser = __commonJS({
  "../node_modules/fast-xml-parser/src/xmlparser/XMLParser.js"(exports, module) {
    var { buildOptions } = require_OptionsBuilder();
    var OrderedObjParser = require_OrderedObjParser();
    var { prettify } = require_node2json();
    var validator = require_validator();
    var XMLParser2 = class {
      constructor(options) {
        this.externalEntities = {};
        this.options = buildOptions(options);
      }
      /**
       * Parse XML dats to JS object 
       * @param {string|Buffer} xmlData 
       * @param {boolean|Object} validationOption 
       */
      parse(xmlData, validationOption) {
        if (typeof xmlData === "string") {
        } else if (xmlData.toString) {
          xmlData = xmlData.toString();
        } else {
          throw new Error("XML data is accepted in String or Bytes[] form.");
        }
        if (validationOption) {
          if (validationOption === true) validationOption = {};
          const result = validator.validate(xmlData, validationOption);
          if (result !== true) {
            throw Error(`${result.err.msg}:${result.err.line}:${result.err.col}`);
          }
        }
        const orderedObjParser = new OrderedObjParser(this.options);
        orderedObjParser.addExternalEntities(this.externalEntities);
        const orderedResult = orderedObjParser.parseXml(xmlData);
        if (this.options.preserveOrder || orderedResult === void 0) return orderedResult;
        else return prettify(orderedResult, this.options);
      }
      /**
       * Add Entity which is not by default supported by this library
       * @param {string} key 
       * @param {string} value 
       */
      addEntity(key, value) {
        if (value.indexOf("&") !== -1) {
          throw new Error("Entity value can't have '&'");
        } else if (key.indexOf("&") !== -1 || key.indexOf(";") !== -1) {
          throw new Error("An entity must be set without '&' and ';'. Eg. use '#xD' for '&#xD;'");
        } else if (value === "&") {
          throw new Error("An entity with value '&' is not permitted");
        } else {
          this.externalEntities[key] = value;
        }
      }
    };
    module.exports = XMLParser2;
  }
});

// ../node_modules/fast-xml-parser/src/xmlbuilder/orderedJs2Xml.js
var require_orderedJs2Xml = __commonJS({
  "../node_modules/fast-xml-parser/src/xmlbuilder/orderedJs2Xml.js"(exports, module) {
    var EOL = "\n";
    function toXml(jArray, options) {
      let indentation = "";
      if (options.format && options.indentBy.length > 0) {
        indentation = EOL;
      }
      return arrToStr(jArray, options, "", indentation);
    }
    function arrToStr(arr, options, jPath, indentation) {
      let xmlStr = "";
      let isPreviousElementTag = false;
      if (!Array.isArray(arr)) {
        if (arr !== void 0 && arr !== null) {
          let text = arr.toString();
          text = replaceEntitiesValue(text, options);
          return text;
        }
        return "";
      }
      for (let i = 0; i < arr.length; i++) {
        const tagObj = arr[i];
        const tagName = propName(tagObj);
        if (tagName === void 0) continue;
        let newJPath = "";
        if (jPath.length === 0) newJPath = tagName;
        else newJPath = `${jPath}.${tagName}`;
        if (tagName === options.textNodeName) {
          let tagText = tagObj[tagName];
          if (!isStopNode(newJPath, options)) {
            tagText = options.tagValueProcessor(tagName, tagText);
            tagText = replaceEntitiesValue(tagText, options);
          }
          if (isPreviousElementTag) {
            xmlStr += indentation;
          }
          xmlStr += tagText;
          isPreviousElementTag = false;
          continue;
        } else if (tagName === options.cdataPropName) {
          if (isPreviousElementTag) {
            xmlStr += indentation;
          }
          const cdataVal = String(tagObj[tagName][0][options.textNodeName]).replace(/\]\]>/g, "]]]]><![CDATA[>");
          xmlStr += `<![CDATA[${cdataVal}]]>`;
          isPreviousElementTag = false;
          continue;
        } else if (tagName === options.commentPropName) {
          const commentVal = String(tagObj[tagName][0][options.textNodeName]).replace(/--/g, "- -").replace(/-$/, "- ");
          xmlStr += indentation + `<!--${commentVal}-->`;
          isPreviousElementTag = true;
          continue;
        } else if (tagName[0] === "?") {
          const attStr2 = attr_to_str(tagObj[":@"], options);
          const tempInd = tagName === "?xml" ? "" : indentation;
          let piTextNodeName = tagObj[tagName][0][options.textNodeName];
          piTextNodeName = piTextNodeName.length !== 0 ? " " + piTextNodeName : "";
          xmlStr += tempInd + `<${tagName}${piTextNodeName}${attStr2}?>`;
          isPreviousElementTag = true;
          continue;
        }
        let newIdentation = indentation;
        if (newIdentation !== "") {
          newIdentation += options.indentBy;
        }
        const attStr = attr_to_str(tagObj[":@"], options);
        const tagStart = indentation + `<${tagName}${attStr}`;
        const tagValue = arrToStr(tagObj[tagName], options, newJPath, newIdentation);
        if (options.unpairedTags.indexOf(tagName) !== -1) {
          if (options.suppressUnpairedNode) xmlStr += tagStart + ">";
          else xmlStr += tagStart + "/>";
        } else if ((!tagValue || tagValue.length === 0) && options.suppressEmptyNode) {
          xmlStr += tagStart + "/>";
        } else if (tagValue && tagValue.endsWith(">")) {
          xmlStr += tagStart + `>${tagValue}${indentation}</${tagName}>`;
        } else {
          xmlStr += tagStart + ">";
          if (tagValue && indentation !== "" && (tagValue.includes("/>") || tagValue.includes("</"))) {
            xmlStr += indentation + options.indentBy + tagValue + indentation;
          } else {
            xmlStr += tagValue;
          }
          xmlStr += `</${tagName}>`;
        }
        isPreviousElementTag = true;
      }
      return xmlStr;
    }
    function propName(obj) {
      const keys = Object.keys(obj);
      for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        if (!Object.prototype.hasOwnProperty.call(obj, key)) continue;
        if (key !== ":@") return key;
      }
    }
    function attr_to_str(attrMap, options) {
      let attrStr = "";
      if (attrMap && !options.ignoreAttributes) {
        for (let attr in attrMap) {
          if (!Object.prototype.hasOwnProperty.call(attrMap, attr)) continue;
          let attrVal = options.attributeValueProcessor(attr, attrMap[attr]);
          attrVal = replaceEntitiesValue(attrVal, options);
          if (attrVal === true && options.suppressBooleanAttributes) {
            attrStr += ` ${attr.substr(options.attributeNamePrefix.length)}`;
          } else {
            attrStr += ` ${attr.substr(options.attributeNamePrefix.length)}="${attrVal}"`;
          }
        }
      }
      return attrStr;
    }
    function isStopNode(jPath, options) {
      jPath = jPath.substr(0, jPath.length - options.textNodeName.length - 1);
      let tagName = jPath.substr(jPath.lastIndexOf(".") + 1);
      for (let index in options.stopNodes) {
        if (options.stopNodes[index] === jPath || options.stopNodes[index] === "*." + tagName) return true;
      }
      return false;
    }
    function replaceEntitiesValue(textValue, options) {
      if (textValue && textValue.length > 0 && options.processEntities) {
        for (let i = 0; i < options.entities.length; i++) {
          const entity = options.entities[i];
          textValue = textValue.replace(entity.regex, entity.val);
        }
      }
      return textValue;
    }
    module.exports = toXml;
  }
});

// ../node_modules/fast-xml-parser/src/xmlbuilder/json2xml.js
var require_json2xml = __commonJS({
  "../node_modules/fast-xml-parser/src/xmlbuilder/json2xml.js"(exports, module) {
    "use strict";
    var buildFromOrderedJs = require_orderedJs2Xml();
    var getIgnoreAttributesFn = require_ignoreAttributes();
    var defaultOptions = {
      attributeNamePrefix: "@_",
      attributesGroupName: false,
      textNodeName: "#text",
      ignoreAttributes: true,
      cdataPropName: false,
      format: false,
      indentBy: "  ",
      suppressEmptyNode: false,
      suppressUnpairedNode: true,
      suppressBooleanAttributes: true,
      tagValueProcessor: function(key, a) {
        return a;
      },
      attributeValueProcessor: function(attrName, a) {
        return a;
      },
      preserveOrder: false,
      commentPropName: false,
      unpairedTags: [],
      entities: [
        { regex: new RegExp("&", "g"), val: "&amp;" },
        //it must be on top
        { regex: new RegExp(">", "g"), val: "&gt;" },
        { regex: new RegExp("<", "g"), val: "&lt;" },
        { regex: new RegExp("'", "g"), val: "&apos;" },
        { regex: new RegExp('"', "g"), val: "&quot;" }
      ],
      processEntities: true,
      stopNodes: [],
      // transformTagName: false,
      // transformAttributeName: false,
      oneListGroup: false
    };
    function Builder(options) {
      this.options = Object.assign({}, defaultOptions, options);
      if (this.options.ignoreAttributes === true || this.options.attributesGroupName) {
        this.isAttribute = function() {
          return false;
        };
      } else {
        this.ignoreAttributesFn = getIgnoreAttributesFn(this.options.ignoreAttributes);
        this.attrPrefixLen = this.options.attributeNamePrefix.length;
        this.isAttribute = isAttribute;
      }
      this.processTextOrObjNode = processTextOrObjNode;
      if (this.options.format) {
        this.indentate = indentate;
        this.tagEndChar = ">\n";
        this.newLine = "\n";
      } else {
        this.indentate = function() {
          return "";
        };
        this.tagEndChar = ">";
        this.newLine = "";
      }
    }
    Builder.prototype.build = function(jObj) {
      if (this.options.preserveOrder) {
        return buildFromOrderedJs(jObj, this.options);
      } else {
        if (Array.isArray(jObj) && this.options.arrayNodeName && this.options.arrayNodeName.length > 1) {
          jObj = {
            [this.options.arrayNodeName]: jObj
          };
        }
        return this.j2x(jObj, 0, []).val;
      }
    };
    Builder.prototype.j2x = function(jObj, level, ajPath) {
      let attrStr = "";
      let val = "";
      const jPath = ajPath.join(".");
      for (let key in jObj) {
        if (!Object.prototype.hasOwnProperty.call(jObj, key)) continue;
        if (typeof jObj[key] === "undefined") {
          if (this.isAttribute(key)) {
            val += "";
          }
        } else if (jObj[key] === null) {
          if (this.isAttribute(key)) {
            val += "";
          } else if (key === this.options.cdataPropName) {
            val += "";
          } else if (key[0] === "?") {
            val += this.indentate(level) + "<" + key + "?" + this.tagEndChar;
          } else {
            val += this.indentate(level) + "<" + key + "/" + this.tagEndChar;
          }
        } else if (jObj[key] instanceof Date) {
          val += this.buildTextValNode(jObj[key], key, "", level);
        } else if (typeof jObj[key] !== "object") {
          const attr = this.isAttribute(key);
          if (attr && !this.ignoreAttributesFn(attr, jPath)) {
            attrStr += this.buildAttrPairStr(attr, "" + jObj[key]);
          } else if (!attr) {
            if (key === this.options.textNodeName) {
              let newval = this.options.tagValueProcessor(key, "" + jObj[key]);
              val += this.replaceEntitiesValue(newval);
            } else {
              val += this.buildTextValNode(jObj[key], key, "", level);
            }
          }
        } else if (Array.isArray(jObj[key])) {
          const arrLen = jObj[key].length;
          let listTagVal = "";
          let listTagAttr = "";
          for (let j = 0; j < arrLen; j++) {
            const item = jObj[key][j];
            if (typeof item === "undefined") {
            } else if (item === null) {
              if (key[0] === "?") val += this.indentate(level) + "<" + key + "?" + this.tagEndChar;
              else val += this.indentate(level) + "<" + key + "/" + this.tagEndChar;
            } else if (typeof item === "object") {
              if (this.options.oneListGroup) {
                const result = this.j2x(item, level + 1, ajPath.concat(key));
                listTagVal += result.val;
                if (this.options.attributesGroupName && item.hasOwnProperty(this.options.attributesGroupName)) {
                  listTagAttr += result.attrStr;
                }
              } else {
                listTagVal += this.processTextOrObjNode(item, key, level, ajPath);
              }
            } else {
              if (this.options.oneListGroup) {
                let textValue = this.options.tagValueProcessor(key, item);
                textValue = this.replaceEntitiesValue(textValue);
                listTagVal += textValue;
              } else {
                listTagVal += this.buildTextValNode(item, key, "", level);
              }
            }
          }
          if (this.options.oneListGroup) {
            listTagVal = this.buildObjectNode(listTagVal, key, listTagAttr, level);
          }
          val += listTagVal;
        } else {
          if (this.options.attributesGroupName && key === this.options.attributesGroupName) {
            const Ks = Object.keys(jObj[key]);
            const L = Ks.length;
            for (let j = 0; j < L; j++) {
              attrStr += this.buildAttrPairStr(Ks[j], "" + jObj[key][Ks[j]]);
            }
          } else {
            val += this.processTextOrObjNode(jObj[key], key, level, ajPath);
          }
        }
      }
      return { attrStr, val };
    };
    Builder.prototype.buildAttrPairStr = function(attrName, val) {
      val = this.options.attributeValueProcessor(attrName, "" + val);
      val = this.replaceEntitiesValue(val);
      if (this.options.suppressBooleanAttributes && val === "true") {
        return " " + attrName;
      } else return " " + attrName + '="' + val + '"';
    };
    function processTextOrObjNode(object, key, level, ajPath) {
      const result = this.j2x(object, level + 1, ajPath.concat(key));
      if (object[this.options.textNodeName] !== void 0 && Object.keys(object).length === 1) {
        return this.buildTextValNode(object[this.options.textNodeName], key, result.attrStr, level);
      } else {
        return this.buildObjectNode(result.val, key, result.attrStr, level);
      }
    }
    Builder.prototype.buildObjectNode = function(val, key, attrStr, level) {
      if (val === "") {
        if (key[0] === "?") return this.indentate(level) + "<" + key + attrStr + "?" + this.tagEndChar;
        else {
          return this.indentate(level) + "<" + key + attrStr + this.closeTag(key) + this.tagEndChar;
        }
      } else {
        let tagEndExp = "</" + key + this.tagEndChar;
        let piClosingChar = "";
        if (key[0] === "?") {
          piClosingChar = "?";
          tagEndExp = "";
        }
        if ((attrStr || attrStr === "") && val.indexOf("<") === -1) {
          return this.indentate(level) + "<" + key + attrStr + piClosingChar + ">" + val + tagEndExp;
        } else if (this.options.commentPropName !== false && key === this.options.commentPropName && piClosingChar.length === 0) {
          const safeVal = String(val).replace(/--/g, "- -").replace(/-$/, "- ");
          return this.indentate(level) + `<!--${safeVal}-->` + this.newLine;
        } else {
          return this.indentate(level) + "<" + key + attrStr + piClosingChar + this.tagEndChar + val + this.indentate(level) + tagEndExp;
        }
      }
    };
    Builder.prototype.closeTag = function(key) {
      let closeTag = "";
      if (this.options.unpairedTags.indexOf(key) !== -1) {
        if (!this.options.suppressUnpairedNode) closeTag = "/";
      } else if (this.options.suppressEmptyNode) {
        closeTag = "/";
      } else {
        closeTag = `></${key}`;
      }
      return closeTag;
    };
    Builder.prototype.buildTextValNode = function(val, key, attrStr, level) {
      if (this.options.cdataPropName !== false && key === this.options.cdataPropName) {
        const safeVal = String(val).replace(/\]\]>/g, "]]]]><![CDATA[>");
        return this.indentate(level) + `<![CDATA[${safeVal}]]>` + this.newLine;
      } else if (this.options.commentPropName !== false && key === this.options.commentPropName) {
        const safeVal = String(val).replace(/--/g, "- -").replace(/-$/, "- ");
        return this.indentate(level) + `<!--${safeVal}-->` + this.newLine;
      } else if (key[0] === "?") {
        return this.indentate(level) + "<" + key + attrStr + "?" + this.tagEndChar;
      } else {
        let textValue = this.options.tagValueProcessor(key, val);
        textValue = this.replaceEntitiesValue(textValue);
        if (textValue === "") {
          return this.indentate(level) + "<" + key + attrStr + this.closeTag(key) + this.tagEndChar;
        } else {
          return this.indentate(level) + "<" + key + attrStr + ">" + textValue + "</" + key + this.tagEndChar;
        }
      }
    };
    Builder.prototype.replaceEntitiesValue = function(textValue) {
      if (textValue && textValue.length > 0 && this.options.processEntities) {
        for (let i = 0; i < this.options.entities.length; i++) {
          const entity = this.options.entities[i];
          textValue = textValue.replace(entity.regex, entity.val);
        }
      }
      return textValue;
    };
    function indentate(level) {
      return this.options.indentBy.repeat(level);
    }
    function isAttribute(name) {
      if (name.startsWith(this.options.attributeNamePrefix) && name !== this.options.textNodeName) {
        return name.substr(this.attrPrefixLen);
      } else {
        return false;
      }
    }
    module.exports = Builder;
  }
});

// ../node_modules/fast-xml-parser/src/fxp.js
var require_fxp = __commonJS({
  "../node_modules/fast-xml-parser/src/fxp.js"(exports, module) {
    "use strict";
    var validator = require_validator();
    var XMLParser2 = require_XMLParser();
    var XMLBuilder2 = require_json2xml();
    module.exports = {
      XMLParser: XMLParser2,
      XMLValidator: validator,
      XMLBuilder: XMLBuilder2
    };
  }
});

// ../web/version.ts
var VersionASTg = "1.1.0";

// catalog.ts
var contracts = [
  {
    id: "Matrix",
    title: "Matrix",
    summary: "\u041C\u0430\u0442\u0440\u0438\u0446\u0430 \u0430\u043D\u043D\u043E\u0442\u0430\u0446\u0438\u0439 @tg: required, form/form-roundtrip, CSV header, Parse, inline, deprecated, file: desc.",
    plugins: ["astg", "server", "client-ts", "swagger"]
  },
  {
    id: "REST",
    title: "REST",
    summary: "\u041F\u043E\u043B\u043D\u044B\u0439 HTTP-\u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442: path/query/body, headers/cookies, stream \u0438 multipart, 201, \u043E\u0448\u0438\u0431\u043A\u0438, OPTIONS, XML.",
    plugins: ["astg", "server", "client-ts", "swagger"]
  },
  {
    id: "Modes",
    title: "Modes",
    summary: "\u0420\u0435\u0436\u0438\u043C\u044B \u043C\u0430\u043F\u043F\u0438\u043D\u0433\u0430 http-headers / http-cookies / http-args: body, explicit, implicit.",
    plugins: ["astg", "server", "client-ts", "swagger"]
  },
  {
    id: "Overrides",
    title: "Overrides",
    summary: "\u041A\u0430\u0441\u0442\u043E\u043C\u043D\u044B\u0439 Fiber handler= \u0438 \u0437\u0430\u043F\u0438\u0441\u044C \u043E\u0442\u0432\u0435\u0442\u0430 http-response= \u0431\u0435\u0437 \u0441\u043C\u0435\u043D\u044B \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u0430 \u043C\u0435\u0442\u043E\u0434\u0430.",
    plugins: ["astg", "server", "client-ts"]
  },
  {
    id: "Hybrid",
    title: "Hybrid",
    summary: "\u041E\u0434\u0438\u043D \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441 \u0441 jsonRPC-server \u0438 http-server: RPC \u0438 HTTP \u043D\u0430 \u043E\u0434\u043D\u043E\u043C \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u0435.",
    plugins: ["astg", "server", "client-ts", "swagger"]
  },
  {
    id: "Shapes",
    title: "Shapes",
    summary: "DTO \u0441 \u0430\u043B\u0438\u0430\u0441\u0430\u043C\u0438 \u0438 \u0432\u043D\u0435\u0448\u043D\u0438\u043C\u0438 \u0442\u0438\u043F\u0430\u043C\u0438: JSON-RPC + HTTP body.",
    plugins: ["astg", "server", "client-ts", "swagger"]
  },
  {
    id: "RPC",
    title: "RPC",
    summary: "\u0427\u0438\u0441\u0442\u044B\u0439 JSON-RPC: params, inline result, \u043E\u0448\u0438\u0431\u043A\u0438, DTO, log-skip.",
    plugins: ["astg", "server", "client-ts"]
  },
  {
    id: "Enums",
    title: "Enums",
    summary: "Typed Role/Priority \u0438 bare string \u0441 @tg enums: HTTP echo payload/role/kind.",
    plugins: ["astg", "server", "client-ts", "swagger"]
  },
  {
    id: "Live",
    title: "Live",
    summary: "\u0421\u0442\u0440\u0438\u043C\u044B WS/SSE \u0441 timeline-\u0434\u0435\u043C\u043E: server-stream, client-stream, bidi-chat.",
    plugins: ["astg", "server", "client-ts"]
  },
  {
    id: "LiveMapping",
    title: "LiveMapping",
    summary: "\u041C\u0430\u0442\u0440\u0438\u0446\u0430 header/cookie/query \u043C\u0430\u043F\u043F\u0438\u043D\u0433\u043E\u0432 \u043D\u0430 stream=server (SSE).",
    plugins: ["astg", "server", "client-ts"]
  }
];

// ../web/enums.ts
var EnumsClient = class {
  constructor(_baseClient) {
  }
};

// ../web/enums-http.ts
var EnumsHTTPClient = class {
  constructor(_baseClient) {
    this.baseClient = _baseClient;
  }
  // EchoPayload — DTO с Role/Priority, *Role и []Role.
  async echoPayload(body) {
    const _params_ = {
      body
    };
    let _path_ = "/api/v1/enums/payload";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _bodyObj_ = {
      body: _params_.body
    };
    const _body_ = JSON.stringify(_bodyObj_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Content-Type", "application/json");
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "POST",
      headers: _headers_,
      body: _body_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.out;
  }
  // EchoRole — arg и result именованного string enum.
  async echoRole(role) {
    const _params_ = {
      role
    };
    let _path_ = "/api/v1/enums/role";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _bodyObj_ = {
      role: _params_.role
    };
    const _body_ = JSON.stringify(_bodyObj_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Content-Type", "application/json");
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "POST",
      headers: _headers_,
      body: _body_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.out;
  }
  // EchoBare — голый string + sub-annotation enums (без named type).
  async echoBare(kind) {
    const _params_ = {
      kind
    };
    let _path_ = "/api/v1/enums/bare";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _bodyObj_ = {
      kind: _params_.kind
    };
    const _body_ = JSON.stringify(_bodyObj_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Content-Type", "application/json");
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "POST",
      headers: _headers_,
      body: _body_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.out;
  }
};

// ../web/error.ts
function defaultErrorDecoder(errData) {
  const jsonrpcError = errData;
  return new Error(jsonrpcError.message ?? "unknown error");
}
var ResponseError = class extends Error {
  constructor(statusCode, contentType, body) {
    super(`HTTP error: ${statusCode}`);
    this.statusCode = statusCode;
    this.contentType = contentType;
    this.body = body;
  }
  code() {
    return this.statusCode;
  }
};
function defaultHTTPErrorDecoder(statusCode, contentType, body) {
  return new ResponseError(statusCode, contentType, body);
}

// ../web/headers.ts
var headerClientId = "X-Client-Id";
async function buildClientHeaders(options) {
  let userHeaders = {};
  if (options.headers && typeof options.headers === "function") {
    userHeaders = await options.headers();
  } else if (options.headers) {
    userHeaders = options.headers;
  }
  const result = {
    ...userHeaders
  };
  if (!(headerClientId in result)) {
    result[headerClientId] = options.clientName;
  }
  return result;
}

// ../web/hybrid.ts
var HybridClient = class {
  constructor(_baseClient) {
    this.baseClient = _baseClient;
    this.client = _baseClient.getRpcClient();
  }
  // RpcPing — только JSON-RPC (без http-method).
  async rpcPing() {
    const params = {};
    const execResult = await this.client.exec("hybrid.rpcPing", params);
    if (execResult.type !== "success") {
      throw this.baseClient.decodeRPCError(execResult.error);
    }
    const result = execResult.result;
    return result.message;
  }
  // RpcPing — только JSON-RPC (без http-method).
  reqRpcPing(callback) {
    const params = {};
    const _request = {
      rpcRequest: {
        jsonrpc: "2.0",
        method: "hybrid.rpcPing",
        params,
        id: this.baseClient.getRpcClient().generateId()
      },
      retHandler: void 0
    };
    if (callback) {
      _request.retHandler = (error, rpcResponse) => {
        if (error === null && rpcResponse) {
          if (rpcResponse.error) {
            const rpcErr = this.baseClient.decodeRPCError(rpcResponse.error);
            callback(null, rpcErr);
          }
          if (rpcResponse && !rpcResponse.error) {
            const result = rpcResponse.result;
            callback(result.message, null);
          }
        }
        if (error || !rpcResponse) {
          callback(null, error || new Error("unknown error"));
        }
      };
    }
    return _request;
  }
  // Executes a batch of JSON-RPC requests
  // @param calls - Array of JSON-RPC calls to execute
  async execBatch(calls) {
    return this.client.callBatch(calls);
  }
};

// ../web/hybrid-http.ts
var HybridHTTPClient = class {
  constructor(_baseClient) {
    this.baseClient = _baseClient;
  }
  // HttpEcho — явный HTTP-метод на том же интерфейсе.
  async httpEcho(msg) {
    const _params_ = {
      msg
    };
    let _path_ = "/api/v1/hybrid/echo";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _query_ = new URLSearchParams();
    _query_.set("msg", _params_.msg);
    if (_query_.toString() !== "") {
      _url_ = _url_ + "?" + _query_.toString();
    }
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.out;
  }
};

// ../web/identity.ts
var cachedClientName;
function isNodeRuntime() {
  const proc = globalThis.process;
  return typeof proc?.versions?.node === "string";
}
function readNodeHostname() {
  const proc = globalThis.process;
  const builtin = proc?.getBuiltinModule?.("node:os");
  if (builtin && typeof builtin.hostname === "function") {
    return builtin.hostname();
  }
  const req = globalThis.require;
  if (typeof req === "function") {
    return req("node:os").hostname();
  }
  return "";
}
function fnv1a32(input) {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}
function resolveBrowserToken() {
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes("edg/")) {
    return "edge";
  }
  if (ua.includes("firefox/")) {
    return "firefox";
  }
  if (ua.includes("opr/") || ua.includes("opera")) {
    return "opera";
  }
  if (ua.includes("chrome/")) {
    return "chrome";
  }
  if (ua.includes("safari/")) {
    return "safari";
  }
  return "unknown";
}
function resolveBrowserId() {
  return fnv1a32(navigator.userAgent);
}
function resolveDefaultClientName() {
  if (cachedClientName !== void 0) {
    return cachedClientName;
  }
  if (isNodeRuntime()) {
    const hostname = readNodeHostname();
    cachedClientName = hostname !== "" ? `${hostname}_astg_ts_${VersionASTg}` : `astg_ts_${VersionASTg}`;
    return cachedClientName;
  }
  const browserToken = resolveBrowserToken();
  const browserId = resolveBrowserId();
  cachedClientName = `${browserToken}_${browserId}_astg_ts_${VersionASTg}`;
  return cachedClientName;
}

// ../web/jsonrpc/client.ts
var JsonRpcClient = class {
  constructor(options) {
    this.options = options;
  }
  generateId() {
    return this.options.idGeneratorFn ? this.options.idGeneratorFn() : crypto.randomUUID();
  }
  // Calls a JSON-RPC method
  async exec(method, params) {
    const id = this.options.idGeneratorFn ? this.options.idGeneratorFn() : crypto.randomUUID();
    const request = {
      jsonrpc: "2.0",
      method,
      params: params || {},
      id
    };
    const headers = await buildClientHeaders(this.options);
    const response = await fetch(this.options.url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...headers
      },
      body: JSON.stringify(request)
    });
    if (!response.ok) {
      const errorBody = await response.text();
      throw new Error("HTTP error: " + response.status + ": " + errorBody);
    }
    const data = await response.json();
    if (data.error) {
      return {
        type: "error",
        error: data.error
      };
    }
    return {
      type: "success",
      result: data.result
    };
  }
  // Calls multiple JSON-RPC methods in a single request
  // @returns Map with response ID as key and ResponseRPC as value, or null on error
  async callBatch(requests) {
    const headers = await buildClientHeaders(this.options);
    const response = await fetch(this.options.url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...headers
      },
      body: JSON.stringify(requests)
    });
    if (!response.ok) {
      await response.text();
      return null;
    }
    const data = await response.json();
    const responseMap = /* @__PURE__ */ new Map();
    for (const resp of data) {
      responseMap.set(resp.id, resp);
    }
    return responseMap;
  }
};

// ../web/live.ts
var LiveClient = class {
  constructor(_baseClient) {
    this.baseClient = _baseClient;
  }
  websocketURL(streamPath, query) {
    const url = new URL(this.baseClient.resolveURL(streamPath, query));
    url.protocol = url.protocol === "https:" ? "wss:" : "ws:";
    return url.toString();
  }
  openWebSocket(streamPath, query, signal) {
    return new Promise((resolve, reject) => {
      if (signal?.aborted) {
        reject(signal.reason instanceof Error ? signal.reason : new DOMException("This operation was aborted", "AbortError"));
        return;
      }
      const socket = new WebSocket(this.websocketURL(streamPath, query));
      const onAbort = () => {
        socket.close();
        reject(signal?.reason instanceof Error ? signal.reason : new DOMException("This operation was aborted", "AbortError"));
      };
      signal?.addEventListener("abort", onAbort, {
        once: true
      });
      socket.addEventListener("open", () => {
        signal?.removeEventListener("abort", onAbort);
        resolve(socket);
      }, {
        once: true
      });
      socket.addEventListener("error", () => {
        signal?.removeEventListener("abort", onAbort);
        reject(new Error("WebSocket connection failed"));
      }, {
        once: true
      });
    });
  }
  async *streamWebSocket(streamPath, method, params, input, query, signal, onReady) {
    if (signal?.aborted) {
      throw signal.reason instanceof Error ? signal.reason : new DOMException("This operation was aborted", "AbortError");
    }
    const socket = await this.openWebSocket(streamPath, query, signal);
    onReady?.();
    const id = crypto.randomUUID();
    const maxBufferedMessages = 32;
    const messages = [];
    let done = false;
    let closed = false;
    let overflowed = false;
    let wake;
    const onAbort = () => {
      socket.close();
      wake?.();
    };
    signal?.addEventListener("abort", onAbort, {
      once: true
    });
    const onSocketClosed = () => {
      closed = true;
      wake?.();
    };
    socket.addEventListener("close", onSocketClosed);
    socket.addEventListener("error", onSocketClosed);
    socket.addEventListener("message", (event) => {
      if (messages.length >= maxBufferedMessages) {
        overflowed = true;
        socket.close();
        wake?.();
        return;
      }
      try {
        messages.push(JSON.parse(String(event.data)));
      } catch (_error) {
        closed = true;
        socket.close();
        wake?.();
        return;
      }
      wake?.();
    });
    socket.send(JSON.stringify({
      id,
      jsonrpc: "2.0",
      method,
      params
    }));
    if (input) {
      void (async () => {
        for await (const item of input) {
          if (signal?.aborted || socket.readyState !== WebSocket.OPEN) {
            return;
          }
          socket.send(JSON.stringify({
            jsonrpc: "2.0",
            method: "$/stream",
            params: {
              id,
              item
            }
          }));
        }
        if (signal?.aborted || socket.readyState !== WebSocket.OPEN) {
          return;
        }
        socket.send(JSON.stringify({
          jsonrpc: "2.0",
          method: "$/stream.end",
          params: {
            id
          }
        }));
      })();
    }
    try {
      while (!done) {
        if (signal?.aborted) {
          throw signal.reason instanceof Error ? signal.reason : new DOMException("This operation was aborted", "AbortError");
        }
        if (messages.length === 0) {
          if (closed) {
            throw new Error(overflowed ? "WebSocket incoming buffer overflow" : "WebSocket closed");
          }
          await new Promise((resolve) => {
            wake = resolve;
            if (messages.length > 0 || closed) {
              resolve();
            }
          });
          wake = void 0;
          continue;
        }
        for (const message of messages.splice(0)) {
          const rpc = message;
          if (rpc.method === "$/stream" && rpc.params?.id === id) {
            yield rpc.params.item;
            continue;
          }
          if (rpc.id === id) {
            if (rpc.error) {
              throw this.baseClient.decodeRPCError(rpc.error);
            }
            done = true;
          }
        }
      }
    } finally {
      signal?.removeEventListener("abort", onAbort);
      socket.close();
    }
  }
  async streamWebSocketResult(streamPath, method, params, input, query, signal, onReady) {
    if (signal?.aborted) {
      throw signal.reason instanceof Error ? signal.reason : new DOMException("This operation was aborted", "AbortError");
    }
    const socket = await this.openWebSocket(streamPath, query, signal);
    onReady?.();
    const id = crypto.randomUUID();
    return new Promise((resolve, reject) => {
      let settled = false;
      let onAbort = () => {
        return;
      };
      let failClosed = () => {
        return;
      };
      const settle = (action) => {
        if (settled) {
          return;
        }
        settled = true;
        signal?.removeEventListener("abort", onAbort);
        socket.removeEventListener("close", failClosed);
        socket.removeEventListener("error", failClosed);
        action();
      };
      onAbort = () => {
        settle(() => {
          socket.close();
          reject(signal?.reason instanceof Error ? signal.reason : new DOMException("This operation was aborted", "AbortError"));
        });
      };
      signal?.addEventListener("abort", onAbort, {
        once: true
      });
      failClosed = () => {
        settle(() => {
          reject(new Error("WebSocket closed"));
        });
      };
      socket.addEventListener("close", failClosed);
      socket.addEventListener("error", failClosed);
      socket.addEventListener("message", (event) => {
        let rpc = null;
        try {
          rpc = JSON.parse(String(event.data));
        } catch (_error) {
          socket.close();
          failClosed();
          return;
        }
        if (!rpc || rpc.id !== id) {
          return;
        }
        settle(() => {
          socket.close();
          if (rpc.error) {
            reject(this.baseClient.decodeRPCError(rpc.error));
            return;
          }
          resolve(rpc.result);
        });
      });
      socket.send(JSON.stringify({
        id,
        jsonrpc: "2.0",
        method,
        params
      }));
      void (async () => {
        try {
          for await (const item of input) {
            if (signal?.aborted || socket.readyState !== WebSocket.OPEN) {
              return;
            }
            socket.send(JSON.stringify({
              jsonrpc: "2.0",
              method: "$/stream",
              params: {
                id,
                item
              }
            }));
          }
          if (signal?.aborted || socket.readyState !== WebSocket.OPEN) {
            return;
          }
          socket.send(JSON.stringify({
            jsonrpc: "2.0",
            method: "$/stream.end",
            params: {
              id
            }
          }));
        } catch (error) {
          settle(() => {
            socket.close();
            reject(error);
          });
        }
      })();
    });
  }
  async *streamSSE(streamPath, method, params, query, extraHeaders, signal, onReady) {
    const response = await fetch(this.baseClient.resolveURL(streamPath, query), {
      method: "POST",
      headers: {
        ...await this.baseClient.getHeaders(),
        Accept: "text/event-stream",
        "Content-Type": "application/json",
        ...extraHeaders ?? {}
      },
      body: JSON.stringify({
        id: crypto.randomUUID(),
        jsonrpc: "2.0",
        method,
        params
      }),
      signal
    });
    if (!response.ok || !response.body) {
      await response.body?.cancel();
      throw new Error("SSE request failed: " + String(response.status));
    }
    onReady?.();
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    try {
      while (true) {
        const next = await reader.read();
        if (next.done) {
          return;
        }
        buffer += decoder.decode(next.value, {
          stream: true
        });
        if (buffer.length > 1048576) {
          await reader.cancel();
          throw new Error("SSE event too large");
        }
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.startsWith("data:")) {
            continue;
          }
          const rpc = JSON.parse(line.slice(5).trim());
          if (rpc.error) {
            throw this.baseClient.decodeRPCError(rpc.error);
          }
          if (rpc.method === "$/stream") {
            yield rpc.params?.item;
          }
        }
      }
    } finally {
      try {
        await reader.cancel();
      } catch {
      }
    }
  }
  async *subscribe(symbol, token, signal, onReady) {
    const params = {
      symbol,
      token
    };
    const streamPath = "/api/v1/ws/live";
    const query = void 0;
    for await (const item of this.streamWebSocket(streamPath, "live.subscribe", params, void 0, query, signal, onReady)) {
      yield item;
    }
  }
  async *subscribeSSE(symbol, token, signal, onReady) {
    const params = {
      symbol,
      token
    };
    const streamPath = "/api/v1/sse/live/subscribe";
    const query = void 0;
    const extraHeaders = void 0;
    for await (const item of this.streamSSE(streamPath, "live.subscribe", params, query, extraHeaders, signal, onReady)) {
      yield item;
    }
  }
  async ingest(batchID, samples, signal, onReady) {
    const params = {
      batchID
    };
    const streamPath = "/api/v1/ws/live";
    const query = void 0;
    return this.streamWebSocketResult(streamPath, "live.ingest", params, samples, query, signal, onReady);
  }
  async *chat(room, input, signal, onReady) {
    const params = {
      room
    };
    const streamPath = "/api/v1/ws/live";
    const query = void 0;
    for await (const item of this.streamWebSocket(streamPath, "live.chat", params, input, query, signal, onReady)) {
      yield item;
    }
  }
};

// ../web/live-mapping.ts
var LiveMappingClient = class {
  constructor(_baseClient) {
    this.baseClient = _baseClient;
  }
  websocketURL(streamPath, query) {
    const url = new URL(this.baseClient.resolveURL(streamPath, query));
    url.protocol = url.protocol === "https:" ? "wss:" : "ws:";
    return url.toString();
  }
  openWebSocket(streamPath, query, signal) {
    return new Promise((resolve, reject) => {
      if (signal?.aborted) {
        reject(signal.reason instanceof Error ? signal.reason : new DOMException("This operation was aborted", "AbortError"));
        return;
      }
      const socket = new WebSocket(this.websocketURL(streamPath, query));
      const onAbort = () => {
        socket.close();
        reject(signal?.reason instanceof Error ? signal.reason : new DOMException("This operation was aborted", "AbortError"));
      };
      signal?.addEventListener("abort", onAbort, {
        once: true
      });
      socket.addEventListener("open", () => {
        signal?.removeEventListener("abort", onAbort);
        resolve(socket);
      }, {
        once: true
      });
      socket.addEventListener("error", () => {
        signal?.removeEventListener("abort", onAbort);
        reject(new Error("WebSocket connection failed"));
      }, {
        once: true
      });
    });
  }
  async *streamWebSocket(streamPath, method, params, input, query, signal, onReady) {
    if (signal?.aborted) {
      throw signal.reason instanceof Error ? signal.reason : new DOMException("This operation was aborted", "AbortError");
    }
    const socket = await this.openWebSocket(streamPath, query, signal);
    onReady?.();
    const id = crypto.randomUUID();
    const maxBufferedMessages = 32;
    const messages = [];
    let done = false;
    let closed = false;
    let overflowed = false;
    let wake;
    const onAbort = () => {
      socket.close();
      wake?.();
    };
    signal?.addEventListener("abort", onAbort, {
      once: true
    });
    const onSocketClosed = () => {
      closed = true;
      wake?.();
    };
    socket.addEventListener("close", onSocketClosed);
    socket.addEventListener("error", onSocketClosed);
    socket.addEventListener("message", (event) => {
      if (messages.length >= maxBufferedMessages) {
        overflowed = true;
        socket.close();
        wake?.();
        return;
      }
      try {
        messages.push(JSON.parse(String(event.data)));
      } catch (_error) {
        closed = true;
        socket.close();
        wake?.();
        return;
      }
      wake?.();
    });
    socket.send(JSON.stringify({
      id,
      jsonrpc: "2.0",
      method,
      params
    }));
    if (input) {
      void (async () => {
        for await (const item of input) {
          if (signal?.aborted || socket.readyState !== WebSocket.OPEN) {
            return;
          }
          socket.send(JSON.stringify({
            jsonrpc: "2.0",
            method: "$/stream",
            params: {
              id,
              item
            }
          }));
        }
        if (signal?.aborted || socket.readyState !== WebSocket.OPEN) {
          return;
        }
        socket.send(JSON.stringify({
          jsonrpc: "2.0",
          method: "$/stream.end",
          params: {
            id
          }
        }));
      })();
    }
    try {
      while (!done) {
        if (signal?.aborted) {
          throw signal.reason instanceof Error ? signal.reason : new DOMException("This operation was aborted", "AbortError");
        }
        if (messages.length === 0) {
          if (closed) {
            throw new Error(overflowed ? "WebSocket incoming buffer overflow" : "WebSocket closed");
          }
          await new Promise((resolve) => {
            wake = resolve;
            if (messages.length > 0 || closed) {
              resolve();
            }
          });
          wake = void 0;
          continue;
        }
        for (const message of messages.splice(0)) {
          const rpc = message;
          if (rpc.method === "$/stream" && rpc.params?.id === id) {
            yield rpc.params.item;
            continue;
          }
          if (rpc.id === id) {
            if (rpc.error) {
              throw this.baseClient.decodeRPCError(rpc.error);
            }
            done = true;
          }
        }
      }
    } finally {
      signal?.removeEventListener("abort", onAbort);
      socket.close();
    }
  }
  async *streamSSE(streamPath, method, params, query, extraHeaders, signal, onReady) {
    const response = await fetch(this.baseClient.resolveURL(streamPath, query), {
      method: "POST",
      headers: {
        ...await this.baseClient.getHeaders(),
        Accept: "text/event-stream",
        "Content-Type": "application/json",
        ...extraHeaders ?? {}
      },
      body: JSON.stringify({
        id: crypto.randomUUID(),
        jsonrpc: "2.0",
        method,
        params
      }),
      signal
    });
    if (!response.ok || !response.body) {
      await response.body?.cancel();
      throw new Error("SSE request failed: " + String(response.status));
    }
    onReady?.();
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    try {
      while (true) {
        const next = await reader.read();
        if (next.done) {
          return;
        }
        buffer += decoder.decode(next.value, {
          stream: true
        });
        if (buffer.length > 1048576) {
          await reader.cancel();
          throw new Error("SSE event too large");
        }
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.startsWith("data:")) {
            continue;
          }
          const rpc = JSON.parse(line.slice(5).trim());
          if (rpc.error) {
            throw this.baseClient.decodeRPCError(rpc.error);
          }
          if (rpc.method === "$/stream") {
            yield rpc.params?.item;
          }
        }
      }
    } finally {
      try {
        await reader.cancel();
      } catch {
      }
    }
  }
  async *headerBody(room, token, symbol, signal, onReady) {
    const params = {
      token,
      symbol
    };
    const streamPath = "/api/v1/ws/live-mapping/:room".split(":room").join(encodeURIComponent(String(room)));
    const query = void 0;
    for await (const item of this.streamWebSocket(streamPath, "liveMapping.headerBody", params, void 0, query, signal, onReady)) {
      yield item;
    }
  }
  async *headerBodySSE(room, token, symbol, signal, onReady) {
    const params = {
      token,
      symbol
    };
    const streamPath = "/api/v1/sse/live-mapping/:room/header-body".split(":room").join(encodeURIComponent(String(room)));
    const query = void 0;
    const extraHeaders = void 0;
    for await (const item of this.streamSSE(streamPath, "liveMapping.headerBody", params, query, extraHeaders, signal, onReady)) {
      yield item;
    }
  }
  async *headerImplicit(room, symbol, signal, onReady) {
    const params = {
      symbol
    };
    const streamPath = "/api/v1/ws/live-mapping/:room".split(":room").join(encodeURIComponent(String(room)));
    const query = void 0;
    for await (const item of this.streamWebSocket(streamPath, "liveMapping.headerImplicit", params, void 0, query, signal, onReady)) {
      yield item;
    }
  }
  async *headerImplicitSSE(room, symbol, signal, onReady) {
    const params = {
      symbol
    };
    const streamPath = "/api/v1/sse/live-mapping/:room/header-implicit".split(":room").join(encodeURIComponent(String(room)));
    const query = void 0;
    const extraHeaders = void 0;
    for await (const item of this.streamSSE(streamPath, "liveMapping.headerImplicit", params, query, extraHeaders, signal, onReady)) {
      yield item;
    }
  }
  async *cookieBody(room, ref, symbol, signal, onReady) {
    const params = {
      ref,
      symbol
    };
    const streamPath = "/api/v1/ws/live-mapping/:room".split(":room").join(encodeURIComponent(String(room)));
    const query = void 0;
    for await (const item of this.streamWebSocket(streamPath, "liveMapping.cookieBody", params, void 0, query, signal, onReady)) {
      yield item;
    }
  }
  async *cookieBodySSE(room, ref, symbol, signal, onReady) {
    const params = {
      ref,
      symbol
    };
    const streamPath = "/api/v1/sse/live-mapping/:room/cookie-body".split(":room").join(encodeURIComponent(String(room)));
    const query = void 0;
    const extraHeaders = void 0;
    for await (const item of this.streamSSE(streamPath, "liveMapping.cookieBody", params, query, extraHeaders, signal, onReady)) {
      yield item;
    }
  }
  async *cookieImplicit(room, symbol, signal, onReady) {
    const params = {
      symbol
    };
    const streamPath = "/api/v1/ws/live-mapping/:room".split(":room").join(encodeURIComponent(String(room)));
    const query = void 0;
    for await (const item of this.streamWebSocket(streamPath, "liveMapping.cookieImplicit", params, void 0, query, signal, onReady)) {
      yield item;
    }
  }
  async *cookieImplicitSSE(room, symbol, signal, onReady) {
    const params = {
      symbol
    };
    const streamPath = "/api/v1/sse/live-mapping/:room/cookie-implicit".split(":room").join(encodeURIComponent(String(room)));
    const query = void 0;
    const extraHeaders = void 0;
    for await (const item of this.streamSSE(streamPath, "liveMapping.cookieImplicit", params, query, extraHeaders, signal, onReady)) {
      yield item;
    }
  }
  async *queryExplicit(room, filter, symbol, signal, onReady) {
    const params = {
      symbol
    };
    const streamPath = "/api/v1/ws/live-mapping/:room".split(":room").join(encodeURIComponent(String(room)));
    const query = {
      filter: String(filter)
    };
    for await (const item of this.streamWebSocket(streamPath, "liveMapping.queryExplicit", params, void 0, query, signal, onReady)) {
      yield item;
    }
  }
  async *queryExplicitSSE(room, filter, symbol, signal, onReady) {
    const params = {
      symbol
    };
    const streamPath = "/api/v1/sse/live-mapping/:room/query".split(":room").join(encodeURIComponent(String(room)));
    const query = {
      filter: String(filter)
    };
    const extraHeaders = void 0;
    for await (const item of this.streamSSE(streamPath, "liveMapping.queryExplicit", params, query, extraHeaders, signal, onReady)) {
      yield item;
    }
  }
  async *queryBody(room, filter, symbol, signal, onReady) {
    const params = {
      filter,
      symbol
    };
    const streamPath = "/api/v1/ws/live-mapping/:room".split(":room").join(encodeURIComponent(String(room)));
    const query = {
      filter: String(filter)
    };
    for await (const item of this.streamWebSocket(streamPath, "liveMapping.queryBody", params, void 0, query, signal, onReady)) {
      yield item;
    }
  }
  async *queryBodySSE(room, filter, symbol, signal, onReady) {
    const params = {
      filter,
      symbol
    };
    const streamPath = "/api/v1/sse/live-mapping/:room/query-body".split(":room").join(encodeURIComponent(String(room)));
    const query = {
      filter: String(filter)
    };
    const extraHeaders = void 0;
    for await (const item of this.streamSSE(streamPath, "liveMapping.queryBody", params, query, extraHeaders, signal, onReady)) {
      yield item;
    }
  }
  async *queryImplicit(room, symbol, signal, onReady) {
    const params = {
      symbol
    };
    const streamPath = "/api/v1/ws/live-mapping/:room".split(":room").join(encodeURIComponent(String(room)));
    const query = void 0;
    for await (const item of this.streamWebSocket(streamPath, "liveMapping.queryImplicit", params, void 0, query, signal, onReady)) {
      yield item;
    }
  }
  async *queryImplicitSSE(room, symbol, signal, onReady) {
    const params = {
      symbol
    };
    const streamPath = "/api/v1/sse/live-mapping/:room/query-implicit".split(":room").join(encodeURIComponent(String(room)));
    const query = void 0;
    const extraHeaders = void 0;
    for await (const item of this.streamSSE(streamPath, "liveMapping.queryImplicit", params, query, extraHeaders, signal, onReady)) {
      yield item;
    }
  }
  async *combined(room, token, session, filter, signal, onReady) {
    const params = {
      token,
      session,
      filter
    };
    const streamPath = "/api/v1/ws/live-mapping/:room".split(":room").join(encodeURIComponent(String(room)));
    const query = {
      filter: String(filter)
    };
    for await (const item of this.streamWebSocket(streamPath, "liveMapping.combined", params, void 0, query, signal, onReady)) {
      yield item;
    }
  }
  async *combinedSSE(room, token, session, filter, signal, onReady) {
    const params = {
      token,
      session,
      filter
    };
    const streamPath = "/api/v1/sse/live-mapping/:room/combined".split(":room").join(encodeURIComponent(String(room)));
    const query = {
      filter: String(filter)
    };
    const extraHeaders = void 0;
    for await (const item of this.streamSSE(streamPath, "liveMapping.combined", params, query, extraHeaders, signal, onReady)) {
      yield item;
    }
  }
};

// ../web/form.ts
function parseFormValue(val, kind) {
  if (val == null) {
    return void 0;
  }
  if (kind === "string") {
    return val;
  }
  if (kind === "number") {
    const _n_ = Number(val);
    return Number.isNaN(_n_) ? void 0 : _n_;
  }
  if (kind === "boolean") {
    return val === "true";
  }
  if (kind === "json") {
    try {
      return JSON.parse(val);
    } catch (e) {
      return void 0;
    }
  }
  return val;
}
function parseCSVFormValue(val, kind) {
  if (val == null) {
    return void 0;
  }
  const out = [];
  for (const part of val.split(",")) {
    const elemStr = part.trim();
    if (elemStr === "") {
      continue;
    }
    const elem = parseFormValue(elemStr, kind);
    if (kind === "number") {
      out.push(typeof elem === "number" ? elem : 0);
      continue;
    }
    if (kind === "boolean") {
      out.push(elem === true);
      continue;
    }
    if (elem !== void 0) {
      out.push(elem);
    }
  }
  ;
  return out;
}

// ../web/matrix-http.ts
var MatrixHTTPClient = class {
  constructor(_baseClient) {
    this.baseClient = _baseClient;
  }
  // HeaderRequired — explicit header и dot-notation required.
  async headerRequired(token) {
    const _params_ = {
      token
    };
    let _path_ = "/api/v1/annotations/header-required";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    _headers_.set("X-Auth-Token", _params_.token);
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.ok;
  }
  // CookieRequired — explicit cookie и dot-notation required.
  async cookieRequired(session) {
    const _params_ = {
      session
    };
    let _path_ = "/api/v1/annotations/cookie-required";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _cookieParts_ = [];
    _cookieParts_.push("SessionId=" + encodeURIComponent(_params_.session));
    _headers_.set("Cookie", _cookieParts_.join("; "));
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.ok;
  }
  // QueryOptional — необязательный query-параметр (pointer).
  async queryOptional(filter) {
    const _params_ = {
      filter
    };
    let _path_ = "/api/v1/annotations/query-optional";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _query_ = new URLSearchParams();
    if (_params_.filter !== void 0) {
      _query_.set("filter", _params_.filter);
    }
    if (_query_.toString() !== "") {
      _url_ = _url_ + "?" + _query_.toString();
    }
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.value;
  }
  // QueryRequired — обязательный query-параметр (value type).
  async queryRequired(q) {
    const _params_ = {
      q
    };
    let _path_ = "/api/v1/annotations/query-required";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _query_ = new URLSearchParams();
    _query_.set("q", _params_.q);
    if (_query_.toString() !== "") {
      _url_ = _url_ + "?" + _query_.toString();
    }
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.value;
  }
  // FormBody — application/x-www-form-urlencoded и form: тег.
  async formBody(name, optionalNote) {
    const _params_ = {
      name,
      optionalNote
    };
    let _path_ = "/api/v1/annotations/form";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _bodyParams_ = new URLSearchParams();
    if (_params_.name !== void 0) {
      _bodyParams_.append("displayName", _params_.name);
    }
    if (_params_.optionalNote !== void 0) {
      _bodyParams_.append("note", _params_.optionalNote);
    }
    const _body_ = _bodyParams_.toString();
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Content-Type", "application/x-www-form-urlencoded");
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "POST",
      headers: _headers_,
      body: _body_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.displayName;
  }
  // FormRoundTrip — form request и form response.
  async formRoundTrip(name, note) {
    const _params_ = {
      name,
      note
    };
    let _path_ = "/api/v1/annotations/form-roundtrip";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _bodyParams_ = new URLSearchParams();
    if (_params_.name !== void 0) {
      _bodyParams_.append("displayName", _params_.name);
    }
    if (_params_.note !== void 0) {
      _bodyParams_.append("note", _params_.note);
    }
    const _body_ = _bodyParams_.toString();
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Content-Type", "application/x-www-form-urlencoded");
    _headers_.set("Accept", "application/x-www-form-urlencoded");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "POST",
      headers: _headers_,
      body: _body_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    const _text_ = await _response_.text();
    const _formParams_ = new URLSearchParams(_text_);
    let _responseData_ = {
      displayName: parseFormValue(_formParams_.get("displayName"), "string")
    };
    return _responseData_.displayName;
  }
  // PostAnnotated — JSON body с аннотированным DTO.
  async postAnnotated(body) {
    const _params_ = {
      body
    };
    let _path_ = "/api/v1/annotations/dto";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _bodyObj_ = {
      body: _params_.body
    };
    const _body_ = JSON.stringify(_bodyObj_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Content-Type", "application/json");
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "POST",
      headers: _headers_,
      body: _body_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.result;
  }
  // InlineStructResult — json:inline для результата-структуры.
  async inlineStructResult() {
    let _path_ = "/api/v1/annotations/inline-struct";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_;
  }
  // DeprecatedOp — устаревшая операция.
  async deprecatedOp() {
    let _path_ = "/api/v1/annotations/deprecated";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    return;
  }
  // ArgDesc — dot-notation desc на аргументе.
  async argDesc(token) {
    const _params_ = {
      token
    };
    let _path_ = "/api/v1/annotations/arg-desc";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    _headers_.set("X-Token", _params_.token);
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.message;
  }
  // MethodSwaggerTags — переопределение swaggerTags на уровне метода.
  async methodSwaggerTags() {
    let _path_ = "/api/v1/annotations/method-tags";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.tag;
  }
  // InlineStatus — enableInlineSingle для HTTP-ответа.
  async inlineStatus() {
    let _path_ = "/api/v1/annotations/inline-status";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_;
  }
  // ResultHeader — результат метода маппится в response header.
  async resultHeader() {
    let _path_ = "/api/v1/annotations/result-header";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    const mergedResult = {};
    mergedResult.correlationId = _responseData_?.correlationId;
    mergedResult.correlationId = parseFormValue(_response_.headers.get("X-Correlation-Id"), "string");
    _responseData_ = mergedResult;
    return _responseData_.correlationId;
  }
  // ResultIDsHeader — CSV список в response header (client-ts parseCSVFormValue).
  async resultIDsHeader() {
    let _path_ = "/api/v1/annotations/result-ids-header";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    const mergedResult = {};
    mergedResult.ids = _responseData_?.ids;
    mergedResult.ids = parseCSVFormValue(_response_.headers.get("X-Item-Ids"), "number");
    _responseData_ = mergedResult;
    return _responseData_.ids;
  }
  // ParseHeader — header со строгим token.Parse.
  async parseHeader(code) {
    const _params_ = {
      code
    };
    let _path_ = "/api/v1/annotations/parse-header";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    _headers_.set("X-Parse-Code", _params_.code);
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.value;
  }
};

// ../web/modes-http.ts
var ModesHTTPClient = class {
  constructor(_baseClient) {
    this.baseClient = _baseClient;
  }
  // BodyHeader — header в режиме body (overlay в JSON body, режим по умолчанию).
  async bodyHeader(token, body) {
    const _params_ = {
      token,
      body
    };
    let _path_ = "/api/v1/modes/body-header";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _bodyObj_ = {
      token: _params_.token,
      body: _params_.body
    };
    const _body_ = JSON.stringify(_bodyObj_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Content-Type", "application/json");
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "POST",
      headers: _headers_,
      body: _body_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.ok;
  }
  // ExplicitHeader — header в режиме explicit.
  async explicitHeader(token) {
    const _params_ = {
      token
    };
    let _path_ = "/api/v1/modes/explicit-header";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    _headers_.set("X-Token", _params_.token);
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.ok;
  }
  // ImplicitHeader — header в режиме implicit (скрыт от клиентского exchange).
  async implicitHeader() {
    let _path_ = "/api/v1/modes/implicit-header";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.value;
  }
  // ExplicitCookie — cookie в режиме explicit.
  async explicitCookie(session) {
    const _params_ = {
      session
    };
    let _path_ = "/api/v1/modes/explicit-cookie";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _cookieParts_ = [];
    _cookieParts_.push("SessionRef=" + encodeURIComponent(_params_.session));
    _headers_.set("Cookie", _cookieParts_.join("; "));
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.ok;
  }
  // ImplicitCookie — cookie в режиме implicit.
  async implicitCookie() {
    let _path_ = "/api/v1/modes/implicit-cookie";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.ok;
  }
  // BodyCookie — cookie в режиме body (overlay в JSON body).
  async bodyCookie(ref, body) {
    const _params_ = {
      ref,
      body
    };
    let _path_ = "/api/v1/modes/body-cookie";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _bodyObj_ = {
      ref: _params_.ref,
      body: _params_.body
    };
    const _body_ = JSON.stringify(_bodyObj_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Content-Type", "application/json");
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "POST",
      headers: _headers_,
      body: _body_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.ok;
  }
  // ExplicitArgs — query в режиме explicit.
  async explicitArgs(q) {
    const _params_ = {
      q
    };
    let _path_ = "/api/v1/modes/explicit-query";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _query_ = new URLSearchParams();
    _query_.set("q", _params_.q);
    if (_query_.toString() !== "") {
      _url_ = _url_ + "?" + _query_.toString();
    }
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.value;
  }
  // ImplicitArgs — query в режиме implicit.
  async implicitArgs() {
    let _path_ = "/api/v1/modes/implicit-query";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.value;
  }
  // BodyArgs — query/arg в режиме body (overlay).
  async bodyArgs(q, body) {
    const _params_ = {
      q,
      body
    };
    let _path_ = "/api/v1/modes/body-query";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _query_ = new URLSearchParams();
    _query_.set("q", _params_.q);
    if (_query_.toString() !== "") {
      _url_ = _url_ + "?" + _query_.toString();
    }
    const _bodyObj_ = {
      body: _params_.body
    };
    const _body_ = JSON.stringify(_bodyObj_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Content-Type", "application/json");
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "POST",
      headers: _headers_,
      body: _body_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.ok;
  }
  // Combined — header, cookie и query в одном методе (все explicit).
  async combined(token, session, q) {
    const _params_ = {
      token,
      session,
      q
    };
    let _path_ = "/api/v1/modes/combined";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _query_ = new URLSearchParams();
    _query_.set("q", _params_.q);
    if (_query_.toString() !== "") {
      _url_ = _url_ + "?" + _query_.toString();
    }
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    _headers_.set("X-Token", _params_.token);
    const _cookieParts_ = [];
    _cookieParts_.push("SessionRef=" + encodeURIComponent(_params_.session));
    _headers_.set("Cookie", _cookieParts_.join("; "));
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.value;
  }
  // CombinedBody — header, cookie и query в body-режиме поверх JSON body.
  async combinedBody(token, session, q, body) {
    const _params_ = {
      token,
      session,
      q,
      body
    };
    let _path_ = "/api/v1/modes/combined-body";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _query_ = new URLSearchParams();
    _query_.set("q", _params_.q);
    if (_query_.toString() !== "") {
      _url_ = _url_ + "?" + _query_.toString();
    }
    const _bodyObj_ = {
      token: _params_.token,
      session: _params_.session,
      body: _params_.body
    };
    const _body_ = JSON.stringify(_bodyObj_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Content-Type", "application/json");
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "POST",
      headers: _headers_,
      body: _body_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.ok;
  }
};

// ../web/overrides-http.ts
var OverridesHTTPClient = class {
  constructor(_baseClient) {
    this.baseClient = _baseClient;
  }
  // CustomPing — полностью свой обработчик маршрута.
  async customPing() {
    let _path_ = "/api/v1/overrides/ping";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.message;
  }
  // CustomEcho — кастомная запись HTTP-ответа через http-response.
  async customEcho(text) {
    const _params_ = {
      text
    };
    let _path_ = "/api/v1/overrides/echo";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _query_ = new URLSearchParams();
    _query_.set("text", _params_.text);
    if (_query_.toString() !== "") {
      _url_ = _url_ + "?" + _query_.toString();
    }
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.echo;
  }
};

// ../web/rest-http.ts
var import_fast_xml_parser = __toESM(require_fxp(), 1);
var RESTHTTPClient = class {
  constructor(_baseClient) {
    this.baseClient = _baseClient;
  }
  // GetByPath — GET с параметром пути (:id).
  async getByPath(id) {
    const _params_ = {
      id
    };
    let _path_ = "/api/v1/item/:id";
    _path_ = _path_.replace(":id", encodeURIComponent(_params_.id));
    let _url_ = this.baseClient.resolveURL(_path_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_?.item ?? null;
  }
  // GetByQuery — GET с query-параметром.
  async getByQuery(q) {
    const _params_ = {
      q
    };
    let _path_ = "/api/v1/REST/getByQuery";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _query_ = new URLSearchParams();
    _query_.set("q", _params_.q);
    if (_query_.toString() !== "") {
      _url_ = _url_ + "?" + _query_.toString();
    }
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.items;
  }
  // PostBody — POST с JSON body.
  async postBody(body) {
    const _params_ = {
      body
    };
    let _path_ = "/api/v1/item";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _bodyObj_ = {
      body: _params_.body
    };
    const _body_ = JSON.stringify(_bodyObj_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Content-Type", "application/json");
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "POST",
      headers: _headers_,
      body: _body_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_?.item ?? null;
  }
  // Put — PUT с path и body.
  async put(id, body) {
    const _params_ = {
      id,
      body
    };
    let _path_ = "/api/v1/item/:id";
    _path_ = _path_.replace(":id", encodeURIComponent(_params_.id));
    let _url_ = this.baseClient.resolveURL(_path_);
    const _bodyObj_ = {
      body: _params_.body
    };
    const _body_ = JSON.stringify(_bodyObj_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Content-Type", "application/json");
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "PUT",
      headers: _headers_,
      body: _body_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_?.item ?? null;
  }
  // Patch — PATCH с path и body.
  async patch(id, body) {
    const _params_ = {
      id,
      body
    };
    let _path_ = "/api/v1/REST/patch";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _query_ = new URLSearchParams();
    _query_.set("id", _params_.id);
    if (_query_.toString() !== "") {
      _url_ = _url_ + "?" + _query_.toString();
    }
    const _bodyObj_ = {
      body: _params_.body
    };
    const _body_ = JSON.stringify(_bodyObj_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Content-Type", "application/json");
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "PATCH",
      headers: _headers_,
      body: _body_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_?.item ?? null;
  }
  // Delete — DELETE с path.
  async delete(id) {
    const _params_ = {
      id
    };
    let _path_ = "/api/v1/item/:id";
    _path_ = _path_.replace(":id", encodeURIComponent(_params_.id));
    let _url_ = this.baseClient.resolveURL(_path_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "DELETE",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    return;
  }
  // GetWithHeader — GET, аргумент из заголовка (explicit).
  async getWithHeader(xCustom) {
    const _params_ = {
      xCustom
    };
    let _path_ = "/api/v1/with-header";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    _headers_.set("X-Custom", _params_.xCustom);
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.value;
  }
  // GetWithCookie — GET, аргумент из cookie (explicit).
  async getWithCookie(session) {
    const _params_ = {
      session
    };
    let _path_ = "/api/v1/with-cookie";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _cookieParts_ = [];
    _cookieParts_.push("SessionId=" + encodeURIComponent(_params_.session));
    _headers_.set("Cookie", _cookieParts_.join("; "));
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.value;
  }
  // Upload — один io.Reader: тело запроса одним потоком (не multipart).
  async upload(file) {
    const _params_ = {
      file
    };
    let _path_ = "/api/v1/stream/upload";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _body_ = _params_.file;
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Content-Type", "application/octet-stream");
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "POST",
      headers: _headers_,
      body: _body_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.result;
  }
  // Download — один io.ReadCloser: тело ответа одним потоком (не multipart).
  async download() {
    let _path_ = "/api/v1/stream/download";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/octet-stream");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    const _bodyData_ = await _response_.blob();
    return _bodyData_;
  }
  // Pipe — in io.Reader, out io.ReadCloser: поток через (request body → response body).
  async pipe(input) {
    const _params_ = {
      input
    };
    let _path_ = "/api/v1/stream/pipe";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _body_ = _params_.input;
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Content-Type", "application/octet-stream");
    _headers_.set("Accept", "application/octet-stream");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "POST",
      headers: _headers_,
      body: _body_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    const _bodyData_ = await _response_.blob();
    return _bodyData_;
  }
  // MultipartUpload — один io.Reader + http-multipart (одна часть multipart).
  async multipartUpload(file) {
    const _params_ = {
      file
    };
    let _path_ = "/api/v1/upload";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _body_ = new FormData();
    _body_.append("file", _params_.file);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _multipartReq_ = new Request(_url_, {
      method: "POST",
      body: _body_
    });
    _headers_.set("Content-Type", _multipartReq_.headers.get("Content-Type"));
    const _response_ = await fetch(_url_, {
      method: "POST",
      headers: _headers_,
      body: _multipartReq_.body,
      duplex: "half"
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.id;
  }
  // MultipartUploadMulti — несколько io.Reader → multipart (несколько частей).
  async multipartUploadMulti(partA, partB) {
    const _params_ = {
      partA,
      partB
    };
    let _path_ = "/api/v1/upload-multi";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _body_ = new FormData();
    _body_.append("partA", _params_.partA);
    _body_.append("partB", _params_.partB);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _multipartReq_ = new Request(_url_, {
      method: "POST",
      body: _body_
    });
    _headers_.set("Content-Type", _multipartReq_.headers.get("Content-Type"));
    const _response_ = await fetch(_url_, {
      method: "POST",
      headers: _headers_,
      body: _multipartReq_.body,
      duplex: "half"
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.id;
  }
  // DownloadMultipart — несколько io.ReadCloser → multipart ответ.
  async downloadMultipart() {
    let _path_ = "/api/v1/download-multi";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "multipart/form-data");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    const _formData_ = await _response_.formData();
    return {
      part1: _formData_.get("part1"),
      part2: _formData_.get("part2")
    };
  }
  // PostWithSuccess — кастомный код успеха http-success=201.
  async postWithSuccess(body) {
    const _params_ = {
      body
    };
    let _path_ = "/api/v1/created";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _bodyObj_ = {
      body: _params_.body
    };
    const _body_ = JSON.stringify(_bodyObj_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Content-Type", "application/json");
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "POST",
      headers: _headers_,
      body: _body_
    });
    if (_response_.status != 201) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_?.item ?? null;
  }
  // ReturnsError — возвращает errs.NotFound (проверка маппинга ошибок).
  // @throws {Error} - Possible errors:
  //   - errsNotFound
  async returnsError() {
    let _path_ = "/api/v1/error";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    return;
  }
  // ReturnsErrorData — ошибка с data (trKey/data passthrough в HTTP-ответе).
  // @throws {Error} - Possible errors:
  //   - errsError
  async returnsErrorData(id) {
    const _params_ = {
      id
    };
    let _path_ = "/api/v1/error-data";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _query_ = new URLSearchParams();
    _query_.set("id", _params_.id);
    if (_query_.toString() !== "") {
      _url_ = _url_ + "?" + _query_.toString();
    }
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    return;
  }
  // QueryScalars — указательные не-строковые скаляры в query (deref внутри fmt.Sprint).
  async queryScalars(count, ratio, enabled) {
    const _params_ = {
      count,
      ratio,
      enabled
    };
    let _path_ = "/api/v1/query/scalars";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _query_ = new URLSearchParams();
    if (_params_.count !== void 0) {
      _query_.set("count", String(_params_.count));
    }
    if (_params_.enabled !== void 0) {
      _query_.set("enabled", String(_params_.enabled));
    }
    if (_params_.ratio !== void 0) {
      _query_.set("ratio", String(_params_.ratio));
    }
    if (_query_.toString() !== "") {
      _url_ = _url_ + "?" + _query_.toString();
    }
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.out;
  }
  // QuerySlice — CSV-слайсы в query, включая внешний именованный тип элемента.
  async querySlice(ids, codes) {
    const _params_ = {
      ids,
      codes
    };
    let _path_ = "/api/v1/query/slice";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _query_ = new URLSearchParams();
    _query_.set("codes", _params_.codes.join(","));
    _query_.set("ids", _params_.ids.map(String).join(","));
    if (_query_.toString() !== "") {
      _url_ = _url_ + "?" + _query_.toString();
    }
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.out;
  }
  // QueryRequiredMix — path-параметр в середине пути + required и optional query.
  async queryRequiredMix(id, q, limit) {
    const _params_ = {
      id,
      q,
      limit
    };
    let _path_ = "/api/v1/item/:id/details";
    _path_ = _path_.replace(":id", encodeURIComponent(_params_.id));
    let _url_ = this.baseClient.resolveURL(_path_);
    const _query_ = new URLSearchParams();
    if (_params_.limit !== void 0) {
      _query_.set("lim", String(_params_.limit));
    }
    _query_.set("q", _params_.q);
    if (_query_.toString() !== "") {
      _url_ = _url_ + "?" + _query_.toString();
    }
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "GET",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.value;
  }
  // OptionsProbe — OPTIONS для проверки http-method.
  async optionsProbe() {
    let _path_ = "/api/v1/item/options";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "OPTIONS",
      headers: _headers_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    return;
  }
  // XmlRoundTrip — XML request/response content types.
  async xmlRoundTrip(payload) {
    const _params_ = {
      payload
    };
    let _path_ = "/api/v1/xml/echo";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _bodyObj_ = {
      payload: _params_.payload
    };
    const _body_ = new import_fast_xml_parser.XMLBuilder().build({
      requestRESTXmlRoundTrip: _bodyObj_
    });
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Content-Type", "application/xml");
    _headers_.set("Accept", "application/xml");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "POST",
      headers: _headers_,
      body: _body_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    const _text_ = await _response_.text();
    const _parsed_ = new import_fast_xml_parser.XMLParser().parse(_text_);
    const _rootKeys_ = Object.keys(_parsed_);
    let _responseData_ = _rootKeys_.length === 1 ? _parsed_[_rootKeys_[0]] : _parsed_;
    return _responseData_.out;
  }
};

// ../web/rpc.ts
var RPCClient = class {
  constructor(_baseClient) {
    this.baseClient = _baseClient;
    this.client = _baseClient.getRpcClient();
  }
  // Do — метод без параметров.
  async do() {
    const params = {};
    const execResult = await this.client.exec("RPC.do", params);
    if (execResult.type !== "success") {
      throw this.baseClient.decodeRPCError(execResult.error);
    }
    return;
  }
  // Do — метод без параметров.
  reqDo(callback) {
    const params = {};
    const _request = {
      rpcRequest: {
        jsonrpc: "2.0",
        method: "RPC.do",
        params,
        id: this.baseClient.getRpcClient().generateId()
      },
      retHandler: void 0
    };
    if (callback) {
      _request.retHandler = (error, rpcResponse) => {
        if (error === null && rpcResponse) {
          if (rpcResponse.error) {
            const rpcErr = this.baseClient.decodeRPCError(rpcResponse.error);
            callback(rpcErr);
          }
          if (rpcResponse && !rpcResponse.error) {
            callback(null);
          }
        }
        if (error || !rpcResponse) {
          callback(error || new Error("unknown error"));
        }
      };
    }
    return _request;
  }
  // Echo — один параметр.
  async echo(msg) {
    const params = {
      msg
    };
    const execResult = await this.client.exec("RPC.echo", params);
    if (execResult.type !== "success") {
      throw this.baseClient.decodeRPCError(execResult.error);
    }
    const result = execResult.result;
    return result.out;
  }
  // Echo — один параметр.
  reqEcho(callback, msg) {
    const params = {
      msg
    };
    const _request = {
      rpcRequest: {
        jsonrpc: "2.0",
        method: "RPC.echo",
        params,
        id: this.baseClient.getRpcClient().generateId()
      },
      retHandler: void 0
    };
    if (callback) {
      _request.retHandler = (error, rpcResponse) => {
        if (error === null && rpcResponse) {
          if (rpcResponse.error) {
            const rpcErr = this.baseClient.decodeRPCError(rpcResponse.error);
            callback(null, rpcErr);
          }
          if (rpcResponse && !rpcResponse.error) {
            const result = rpcResponse.result;
            callback(result.out, null);
          }
        }
        if (error || !rpcResponse) {
          callback(null, error || new Error("unknown error"));
        }
      };
    }
    return _request;
  }
  // Add — несколько параметров.
  async add(a, b) {
    const params = {
      a,
      b
    };
    const execResult = await this.client.exec("RPC.add", params);
    if (execResult.type !== "success") {
      throw this.baseClient.decodeRPCError(execResult.error);
    }
    const result = execResult.result;
    return result.sum;
  }
  // Add — несколько параметров.
  reqAdd(callback, a, b) {
    const params = {
      a,
      b
    };
    const _request = {
      rpcRequest: {
        jsonrpc: "2.0",
        method: "RPC.add",
        params,
        id: this.baseClient.getRpcClient().generateId()
      },
      retHandler: void 0
    };
    if (callback) {
      _request.retHandler = (error, rpcResponse) => {
        if (error === null && rpcResponse) {
          if (rpcResponse.error) {
            const rpcErr = this.baseClient.decodeRPCError(rpcResponse.error);
            callback(null, rpcErr);
          }
          if (rpcResponse && !rpcResponse.error) {
            const result = rpcResponse.result;
            callback(result.sum, null);
          }
        }
        if (error || !rpcResponse) {
          callback(null, error || new Error("unknown error"));
        }
      };
    }
    return _request;
  }
  // InlineSingle — один результат, enableInlineSingle (result без обёртки).
  async inlineSingle() {
    const params = {};
    const execResult = await this.client.exec("RPC.inlineSingle", params);
    if (execResult.type !== "success") {
      throw this.baseClient.decodeRPCError(execResult.error);
    }
    const result = execResult.result;
    return result;
  }
  // InlineSingle — один результат, enableInlineSingle (result без обёртки).
  reqInlineSingle(callback) {
    const params = {};
    const _request = {
      rpcRequest: {
        jsonrpc: "2.0",
        method: "RPC.inlineSingle",
        params,
        id: this.baseClient.getRpcClient().generateId()
      },
      retHandler: void 0
    };
    if (callback) {
      _request.retHandler = (error, rpcResponse) => {
        if (error === null && rpcResponse) {
          if (rpcResponse.error) {
            const rpcErr = this.baseClient.decodeRPCError(rpcResponse.error);
            callback(null, rpcErr);
          }
          if (rpcResponse && !rpcResponse.error) {
            const result = rpcResponse.result;
            callback(result, null);
          }
        }
        if (error || !rpcResponse) {
          callback(null, error || new Error("unknown error"));
        }
      };
    }
    return _request;
  }
  // ReturnsError — возвращает errs.NotFound (проверка JSON-RPC error).
  async returnsError() {
    const params = {};
    const execResult = await this.client.exec("RPC.returnsError", params);
    if (execResult.type !== "success") {
      throw this.baseClient.decodeRPCError(execResult.error);
    }
    return;
  }
  // ReturnsError — возвращает errs.NotFound (проверка JSON-RPC error).
  reqReturnsError(callback) {
    const params = {};
    const _request = {
      rpcRequest: {
        jsonrpc: "2.0",
        method: "RPC.returnsError",
        params,
        id: this.baseClient.getRpcClient().generateId()
      },
      retHandler: void 0
    };
    if (callback) {
      _request.retHandler = (error, rpcResponse) => {
        if (error === null && rpcResponse) {
          if (rpcResponse.error) {
            const rpcErr = this.baseClient.decodeRPCError(rpcResponse.error);
            callback(rpcErr);
          }
          if (rpcResponse && !rpcResponse.error) {
            callback(null);
          }
        }
        if (error || !rpcResponse) {
          callback(error || new Error("unknown error"));
        }
      };
    }
    return _request;
  }
  // EchoAnnotated — JSON-RPC с аннотированным DTO.
  async echoAnnotated(payload) {
    const params = {
      payload
    };
    const execResult = await this.client.exec("RPC.echoAnnotated", params);
    if (execResult.type !== "success") {
      throw this.baseClient.decodeRPCError(execResult.error);
    }
    const result = execResult.result;
    return result.out;
  }
  // EchoAnnotated — JSON-RPC с аннотированным DTO.
  reqEchoAnnotated(callback, payload) {
    const params = {
      payload
    };
    const _request = {
      rpcRequest: {
        jsonrpc: "2.0",
        method: "RPC.echoAnnotated",
        params,
        id: this.baseClient.getRpcClient().generateId()
      },
      retHandler: void 0
    };
    if (callback) {
      _request.retHandler = (error, rpcResponse) => {
        if (error === null && rpcResponse) {
          if (rpcResponse.error) {
            const rpcErr = this.baseClient.decodeRPCError(rpcResponse.error);
            callback(null, rpcErr);
          }
          if (rpcResponse && !rpcResponse.error) {
            const result = rpcResponse.result;
            callback(result.out, null);
          }
        }
        if (error || !rpcResponse) {
          callback(null, error || new Error("unknown error"));
        }
      };
    }
    return _request;
  }
  // EchoComposite — DTO с desc на скаляре, $ref (allOf), массиве и pointer-полем (oneOf nullable).
  async echoComposite(payload) {
    const params = {
      payload
    };
    const execResult = await this.client.exec("RPC.echoComposite", params);
    if (execResult.type !== "success") {
      throw this.baseClient.decodeRPCError(execResult.error);
    }
    const result = execResult.result;
    return result.out;
  }
  // EchoComposite — DTO с desc на скаляре, $ref (allOf), массиве и pointer-полем (oneOf nullable).
  reqEchoComposite(callback, payload) {
    const params = {
      payload
    };
    const _request = {
      rpcRequest: {
        jsonrpc: "2.0",
        method: "RPC.echoComposite",
        params,
        id: this.baseClient.getRpcClient().generateId()
      },
      retHandler: void 0
    };
    if (callback) {
      _request.retHandler = (error, rpcResponse) => {
        if (error === null && rpcResponse) {
          if (rpcResponse.error) {
            const rpcErr = this.baseClient.decodeRPCError(rpcResponse.error);
            callback(null, rpcErr);
          }
          if (rpcResponse && !rpcResponse.error) {
            const result = rpcResponse.result;
            callback(result.out, null);
          }
        }
        if (error || !rpcResponse) {
          callback(null, error || new Error("unknown error"));
        }
      };
    }
    return _request;
  }
  // ReturnsErrorWithData — ошибка с data (passthrough в error.data JSON-RPC).
  async returnsErrorWithData(id) {
    const params = {
      id
    };
    const execResult = await this.client.exec("RPC.returnsErrorWithData", params);
    if (execResult.type !== "success") {
      throw this.baseClient.decodeRPCError(execResult.error);
    }
    return;
  }
  // ReturnsErrorWithData — ошибка с data (passthrough в error.data JSON-RPC).
  reqReturnsErrorWithData(callback, id) {
    const params = {
      id
    };
    const _request = {
      rpcRequest: {
        jsonrpc: "2.0",
        method: "RPC.returnsErrorWithData",
        params,
        id: this.baseClient.getRpcClient().generateId()
      },
      retHandler: void 0
    };
    if (callback) {
      _request.retHandler = (error, rpcResponse) => {
        if (error === null && rpcResponse) {
          if (rpcResponse.error) {
            const rpcErr = this.baseClient.decodeRPCError(rpcResponse.error);
            callback(rpcErr);
          }
          if (rpcResponse && !rpcResponse.error) {
            callback(null);
          }
        }
        if (error || !rpcResponse) {
          callback(error || new Error("unknown error"));
        }
      };
    }
    return _request;
  }
  // ReturnsInternal — errs.Internal (-32603): маскировка message+data для internalError.
  async returnsInternal() {
    const params = {};
    const execResult = await this.client.exec("RPC.returnsInternal", params);
    if (execResult.type !== "success") {
      throw this.baseClient.decodeRPCError(execResult.error);
    }
    return;
  }
  // ReturnsInternal — errs.Internal (-32603): маскировка message+data для internalError.
  reqReturnsInternal(callback) {
    const params = {};
    const _request = {
      rpcRequest: {
        jsonrpc: "2.0",
        method: "RPC.returnsInternal",
        params,
        id: this.baseClient.getRpcClient().generateId()
      },
      retHandler: void 0
    };
    if (callback) {
      _request.retHandler = (error, rpcResponse) => {
        if (error === null && rpcResponse) {
          if (rpcResponse.error) {
            const rpcErr = this.baseClient.decodeRPCError(rpcResponse.error);
            callback(rpcErr);
          }
          if (rpcResponse && !rpcResponse.error) {
            callback(null);
          }
        }
        if (error || !rpcResponse) {
          callback(error || new Error("unknown error"));
        }
      };
    }
    return _request;
  }
  // SecretGreeting — log-skip на аргументе метода.
  async secretGreeting(secret, name) {
    const params = {
      secret,
      name
    };
    const execResult = await this.client.exec("RPC.secretGreeting", params);
    if (execResult.type !== "success") {
      throw this.baseClient.decodeRPCError(execResult.error);
    }
    const result = execResult.result;
    return result.greeting;
  }
  // SecretGreeting — log-skip на аргументе метода.
  reqSecretGreeting(callback, secret, name) {
    const params = {
      secret,
      name
    };
    const _request = {
      rpcRequest: {
        jsonrpc: "2.0",
        method: "RPC.secretGreeting",
        params,
        id: this.baseClient.getRpcClient().generateId()
      },
      retHandler: void 0
    };
    if (callback) {
      _request.retHandler = (error, rpcResponse) => {
        if (error === null && rpcResponse) {
          if (rpcResponse.error) {
            const rpcErr = this.baseClient.decodeRPCError(rpcResponse.error);
            callback(null, rpcErr);
          }
          if (rpcResponse && !rpcResponse.error) {
            const result = rpcResponse.result;
            callback(result.greeting, null);
          }
        }
        if (error || !rpcResponse) {
          callback(null, error || new Error("unknown error"));
        }
      };
    }
    return _request;
  }
  // Executes a batch of JSON-RPC requests
  // @param calls - Array of JSON-RPC calls to execute
  async execBatch(calls) {
    return this.client.callBatch(calls);
  }
};

// ../web/shapes.ts
var ShapesClient = class {
  constructor(_baseClient) {
    this.baseClient = _baseClient;
    this.client = _baseClient.getRpcClient();
  }
  // EchoEntity — JSON-RPC round-trip struct с алиасами.
  async echoEntity(entity) {
    const params = {
      entity
    };
    const execResult = await this.client.exec("shapes.echoEntity", params);
    if (execResult.type !== "success") {
      throw this.baseClient.decodeRPCError(execResult.error);
    }
    const result = execResult.result;
    return result.out;
  }
  // EchoEntity — JSON-RPC round-trip struct с алиасами.
  reqEchoEntity(callback, entity) {
    const params = {
      entity
    };
    const _request = {
      rpcRequest: {
        jsonrpc: "2.0",
        method: "shapes.echoEntity",
        params,
        id: this.baseClient.getRpcClient().generateId()
      },
      retHandler: void 0
    };
    if (callback) {
      _request.retHandler = (error, rpcResponse) => {
        if (error === null && rpcResponse) {
          if (rpcResponse.error) {
            const rpcErr = this.baseClient.decodeRPCError(rpcResponse.error);
            callback(null, rpcErr);
          }
          if (rpcResponse && !rpcResponse.error) {
            const result = rpcResponse.result;
            callback(result.out, null);
          }
        }
        if (error || !rpcResponse) {
          callback(null, error || new Error("unknown error"));
        }
      };
    }
    return _request;
  }
  // ParseFilter — алиас dto.AttrFilter → filters.AttrFilter.
  async parseFilter(filter) {
    const params = {
      filter
    };
    const execResult = await this.client.exec("shapes.parseFilter", params);
    if (execResult.type !== "success") {
      throw this.baseClient.decodeRPCError(execResult.error);
    }
    const result = execResult.result;
    return result.ok;
  }
  // ParseFilter — алиас dto.AttrFilter → filters.AttrFilter.
  reqParseFilter(callback, filter) {
    const params = {
      filter
    };
    const _request = {
      rpcRequest: {
        jsonrpc: "2.0",
        method: "shapes.parseFilter",
        params,
        id: this.baseClient.getRpcClient().generateId()
      },
      retHandler: void 0
    };
    if (callback) {
      _request.retHandler = (error, rpcResponse) => {
        if (error === null && rpcResponse) {
          if (rpcResponse.error) {
            const rpcErr = this.baseClient.decodeRPCError(rpcResponse.error);
            callback(null, rpcErr);
          }
          if (rpcResponse && !rpcResponse.error) {
            const result = rpcResponse.result;
            callback(result.ok, null);
          }
        }
        if (error || !rpcResponse) {
          callback(null, error || new Error("unknown error"));
        }
      };
    }
    return _request;
  }
  // ParseFilterDirect — прямой внешний тип в аргументе.
  async parseFilterDirect(filter) {
    const params = {
      filter
    };
    const execResult = await this.client.exec("shapes.parseFilterDirect", params);
    if (execResult.type !== "success") {
      throw this.baseClient.decodeRPCError(execResult.error);
    }
    const result = execResult.result;
    return result.ok;
  }
  // ParseFilterDirect — прямой внешний тип в аргументе.
  reqParseFilterDirect(callback, filter) {
    const params = {
      filter
    };
    const _request = {
      rpcRequest: {
        jsonrpc: "2.0",
        method: "shapes.parseFilterDirect",
        params,
        id: this.baseClient.getRpcClient().generateId()
      },
      retHandler: void 0
    };
    if (callback) {
      _request.retHandler = (error, rpcResponse) => {
        if (error === null && rpcResponse) {
          if (rpcResponse.error) {
            const rpcErr = this.baseClient.decodeRPCError(rpcResponse.error);
            callback(null, rpcErr);
          }
          if (rpcResponse && !rpcResponse.error) {
            const result = rpcResponse.result;
            callback(result.ok, null);
          }
        }
        if (error || !rpcResponse) {
          callback(null, error || new Error("unknown error"));
        }
      };
    }
    return _request;
  }
  // Executes a batch of JSON-RPC requests
  // @param calls - Array of JSON-RPC calls to execute
  async execBatch(calls) {
    return this.client.callBatch(calls);
  }
};

// ../web/shapes-http.ts
var ShapesHTTPClient = class {
  constructor(_baseClient) {
    this.baseClient = _baseClient;
  }
  // PostEntity — HTTP body с dto.Entity (swagger + HTTP client).
  async postEntity(body) {
    const _params_ = {
      body
    };
    let _path_ = "/api/v1/shapes/entity";
    let _url_ = this.baseClient.resolveURL(_path_);
    const _bodyObj_ = {
      body: _params_.body
    };
    const _body_ = JSON.stringify(_bodyObj_);
    const _clientHeaders_ = await this.baseClient.getHeaders();
    const _headers_ = new Headers();
    _headers_.set("Content-Type", "application/json");
    _headers_.set("Accept", "application/json");
    for (const [_key_, _value_] of Object.entries(_clientHeaders_)) {
      _headers_.set(_key_, _value_);
    }
    ;
    const _response_ = await fetch(_url_, {
      method: "POST",
      headers: _headers_,
      body: _body_
    });
    if (_response_.status != 200) {
      const _errorBody_ = await _response_.text();
      const _contentType_ = _response_.headers.get("content-type") ?? "";
      throw this.baseClient.decodeHTTPError(_response_.status, _contentType_, _errorBody_);
    }
    let _responseData_ = await _response_.json();
    return _responseData_.result;
  }
};

// ../web/client.ts
var Client = class {
  constructor(endpoint2, opts) {
    this.endpoint = endpoint2;
    const defaultOptions = {
      url: endpoint2,
      clientName: resolveDefaultClientName(),
      idGeneratorFn: () => {
        return crypto.randomUUID();
      },
      errorDecoder: defaultErrorDecoder,
      httpErrorDecoder: defaultHTTPErrorDecoder
    };
    this.options = Object.assign({}, defaultOptions, opts || {});
    this.rpcClient = new JsonRpcClient(this.options);
  }
  getRpcClient() {
    return this.rpcClient;
  }
  getEndpoint() {
    return this.endpoint;
  }
  // Resolves a declared route against the endpoint path with overlapping segment collapse
  resolveURL(path, query) {
    const url = new URL(this.endpoint);
    const route = path.startsWith("/") ? path : "/" + path;
    url.pathname = this.joinEndpointPath(url.pathname, route);
    url.search = "";
    if (query) {
      for (const [key, value] of Object.entries(query)) {
        url.searchParams.set(key, value);
      }
    }
    return url.toString();
  }
  joinEndpointPath(basePath, routePath) {
    const base = this.splitEndpointPath(basePath);
    const route = this.splitEndpointPath(routePath);
    const overlap = this.endpointPathOverlap(base, route);
    const out = base.slice(0, base.length - overlap).concat(route);
    if (out.length === 0) {
      return "/";
    }
    return "/" + out.join("/");
  }
  splitEndpointPath(raw) {
    const segments = [];
    for (const part of raw.split("/")) {
      if (part === "") {
        continue;
      }
      segments.push(part);
    }
    return segments;
  }
  endpointPathOverlap(base, route) {
    let max = base.length;
    if (route.length < max) {
      max = route.length;
    }
    for (let n = max; n >= 1; n--) {
      if (this.endpointPathSegmentsEqual(base.slice(base.length - n), route.slice(0, n))) {
        return n;
      }
    }
    return 0;
  }
  endpointPathSegmentsEqual(left, right) {
    if (left.length !== right.length) {
      return false;
    }
    for (let i = 0; i < left.length; i++) {
      if (left[i] !== right[i]) {
        return false;
      }
    }
    return true;
  }
  // Decodes JSON-RPC error object from response
  decodeRPCError(errData) {
    return this.options.errorDecoder(errData);
  }
  // Decodes REST HTTP error response body
  decodeHTTPError(statusCode, contentType, body) {
    return this.options.httpErrorDecoder(statusCode, contentType, body);
  }
  // Gets headers for the request, supporting both static headers and dynamic header functions
  async getHeaders() {
    return buildClientHeaders(this.options);
  }
  // Executes a batch of JSON-RPC requests
  async batch(requests) {
    const rpcRequests = [];
    const callbacks = /* @__PURE__ */ new Map();
    const requestIDs = /* @__PURE__ */ new Set();
    for (const request of requests) {
      if (requestIDs.has(request.rpcRequest.id)) {
        throw new Error("duplicate batch request id: " + String(request.rpcRequest.id));
      }
      requestIDs.add(request.rpcRequest.id);
      rpcRequests.push(request.rpcRequest);
      if (request.retHandler !== void 0) {
        callbacks.set(request.rpcRequest.id, request.retHandler);
      }
    }
    const rpcResponses = await this.rpcClient.callBatch(rpcRequests);
    if (rpcResponses === null) {
      for (const callback of callbacks.values()) {
        callback(new Error("batch request failed"), null);
      }
      return;
    }
    for (const [id, response] of rpcResponses) {
      const callback = callbacks.get(id);
      if (callback) {
        if (response !== null) {
          callbacks.delete(id);
        }
        if (response != null && response.error) {
          const rpcErr = this.decodeRPCError(response.error);
          callback(rpcErr, response);
        }
        if (response != null && !response.error) {
          callback(null, response);
        }
      }
    }
    for (const callback of callbacks.values()) {
      callback(new Error("batch response missing"), null);
    }
  }
  enums() {
    return new EnumsClient(this);
  }
  enumsHTTP() {
    return new EnumsHTTPClient(this);
  }
  hybrid() {
    return new HybridClient(this);
  }
  hybridHTTP() {
    return new HybridHTTPClient(this);
  }
  live() {
    return new LiveClient(this);
  }
  liveMapping() {
    return new LiveMappingClient(this);
  }
  matrixHTTP() {
    return new MatrixHTTPClient(this);
  }
  modesHTTP() {
    return new ModesHTTPClient(this);
  }
  overridesHTTP() {
    return new OverridesHTTPClient(this);
  }
  restHTTP() {
    return new RESTHTTPClient(this);
  }
  rpc() {
    return new RPCClient(this);
  }
  shapes() {
    return new ShapesClient(this);
  }
  shapesHTTP() {
    return new ShapesHTTPClient(this);
  }
};

// fixtures.ts
function makeClient(endpoint2, headers = {}) {
  return new Client(endpoint2, {
    headers: {
      "X-Locale": "ru-RU",
      ...headers
    }
  });
}
function sampleItem() {
  return { id: "demo-1", name: "playground" };
}
function sampleAnnotated() {
  return {
    id: "550e8400-e29b-41d4-a716-446655440000",
    name: "annotated",
    status: "active",
    note: "note",
    secret: "secret",
    internal: "internal"
  };
}
function sampleEntity() {
  return {
    id: "550e8400-e29b-41d4-a716-446655440000",
    count: 2,
    filter: { scope: "demo", objects: ["a"], subjects: ["b"] },
    tags: ["t1"]
  };
}
function sampleFilter() {
  return { scope: "demo", objects: ["a"], subjects: ["b"] };
}
function sampleBlob(text, type = "application/octet-stream") {
  return new Blob([text], { type });
}
async function blobText(value) {
  if (value instanceof Blob) {
    return value.text();
  }
  if (typeof value === "string") {
    return value;
  }
  return String(value);
}
function expect(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

// enums.ts
var enumCases = [
  {
    id: "enums.echoPayload",
    contractId: "Enums",
    title: "Echo EnumPayload DTO",
    method: "POST",
    path: "/api/v1/enums/payload",
    detail: "DTO \u0441 typed Role/Priority, optional *Role \u0438 []Role. \u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u043C, \u0447\u0442\u043E client-ts \u0438 HTTP \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u043E \u043A\u043E\u0434\u0438\u0440\u0443\u044E\u0442 closed-set enum \u043F\u043E\u043B\u044F.",
    contract: "EchoPayload(ctx context.Context, body dto.EnumPayload) (out dto.EnumPayload, err error)",
    clientCall: "await client.enumsHTTP().echoPayload(body)",
    run: async ({ endpoint: endpoint2 }) => {
      const body = {
        role: "admin",
        priority: 2,
        optional: "user",
        roles: ["admin", "guest"]
      };
      const out = await makeClient(endpoint2).enumsHTTP().echoPayload(body);
      expect(out.role === "admin" && out.priority === 2, `unexpected ${JSON.stringify(out)}`);
      expect(out.optional === "user", `optional=${String(out.optional)}`);
      expect(Array.isArray(out.roles) && out.roles.length === 2, `roles=${JSON.stringify(out.roles)}`);
      return out;
    }
  },
  {
    id: "enums.echoRole",
    contractId: "Enums",
    title: "Echo typed Role",
    method: "POST",
    path: "/api/v1/enums/role",
    detail: "\u0418\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u043D\u044B\u0439 string enum \u043A\u0430\u043A arg \u0438 result. \u0412 TS \u044D\u0442\u043E union \u043B\u0438\u0442\u0435\u0440\u0430\u043B\u043E\u0432; \u043D\u0430 wire \u2014 \u043E\u0431\u044B\u0447\u043D\u0430\u044F JSON-\u0441\u0442\u0440\u043E\u043A\u0430.",
    contract: "EchoRole(ctx context.Context, role dto.Role) (out dto.Role, err error)",
    clientCall: 'await client.enumsHTTP().echoRole("guest")',
    run: async ({ endpoint: endpoint2 }) => {
      const out = await makeClient(endpoint2).enumsHTTP().echoRole("guest");
      expect(out === "guest", `unexpected ${out}`);
      return out;
    }
  },
  {
    id: "enums.echoBare",
    contractId: "Enums",
    title: "Echo bare enums annotation",
    method: "POST",
    path: "/api/v1/enums/bare",
    detail: "\u0413\u043E\u043B\u044B\u0439 string \u0431\u0435\u0437 named type + @tg kind.enums=alpha,beta,gamma. \u0412 \u043A\u043B\u0438\u0435\u043D\u0442\u0435 \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F string; closed set \u0432\u0438\u0434\u0435\u043D \u0432 OpenAPI/swagger.",
    contract: "// @tg kind.enums=alpha,beta,gamma\nEchoBare(ctx context.Context, kind string) (out string, err error)",
    clientCall: 'await client.enumsHTTP().echoBare("beta")',
    run: async ({ endpoint: endpoint2 }) => {
      const out = await makeClient(endpoint2).enumsHTTP().echoBare("beta");
      expect(out === "beta", `unexpected ${out}`);
      return out;
    }
  }
];

// hybrid.ts
var hybridCases = [
  {
    id: "hybrid.rpcPing",
    contractId: "Hybrid",
    title: "JSON-RPC method on hybrid contract",
    method: "RPC",
    path: "hybrid.rpcPing",
    detail: "\u041D\u0430 \u043E\u0434\u043D\u043E\u043C \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0435 \u0441 HTTP \u043D\u0443\u0436\u0435\u043D \u043C\u0435\u0442\u043E\u0434 \u0442\u043E\u043B\u044C\u043A\u043E \u0434\u043B\u044F JSON-RPC. \u0411\u0435\u0437 http-method \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u0443\u0435\u0442 RpcPing \u0438\u0441\u043A\u043B\u044E\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0432 JSON-RPC map; client \u0432\u044B\u0437\u044B\u0432\u0430\u0435\u0442 hybrid().rpcPing().",
    contract: "RpcPing(ctx context.Context) (message string, err error)",
    clientCall: "await client.hybrid().rpcPing()",
    run: async ({ endpoint: endpoint2 }) => {
      const message = await makeClient(endpoint2).hybrid().rpcPing();
      expect(message === "hybrid-pong", `unexpected ${message}`);
      return message;
    }
  },
  {
    id: "hybrid.httpEcho",
    contractId: "Hybrid",
    title: "HTTP method on hybrid contract",
    method: "GET",
    path: "/api/v1/hybrid/echo",
    detail: "\u0422\u043E\u0442 \u0436\u0435 \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442 \u043E\u0431\u0441\u043B\u0443\u0436\u0438\u0432\u0430\u0435\u0442 \u0438 HTTP: \u044F\u0432\u043D\u044B\u0439 http-method \u0434\u0430\u0451\u0442 REST-\u043C\u0430\u0440\u0448\u0440\u0443\u0442 \u0440\u044F\u0434\u043E\u043C \u0441 RPC. client-ts \u043F\u0440\u0435\u0434\u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 hybridHTTP() \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E \u043E\u0442 hybrid().",
    contract: "// @tg http-method=GET\n// @tg http-path=/hybrid/echo\n// @tg http-args=msg|msg\nHttpEcho(ctx context.Context, msg string) (out string, err error)",
    clientCall: 'await client.hybridHTTP().httpEcho("ping")',
    run: async ({ endpoint: endpoint2 }) => {
      const out = await makeClient(endpoint2).hybridHTTP().httpEcho("ping");
      expect(out === "hybrid:ping", `unexpected ${out}`);
      return out;
    }
  }
];

// streams.ts
function isStreamDemo(value) {
  if (value === null || typeof value !== "object") {
    return false;
  }
  const demo = value;
  return (demo.transport === "ws" || demo.transport === "sse") && typeof demo.method === "string" && typeof demo.path === "string" && Array.isArray(demo.timeline) && demo.summary !== null && typeof demo.summary === "object";
}
function formatTimeline(frames) {
  if (frames.length === 0) {
    return "(empty)";
  }
  return frames.map((frame) => {
    const payload = typeof frame.detail === "string" ? frame.detail : JSON.stringify(frame.detail);
    return `+${String(frame.t).padStart(4, " ")}ms  ${frame.dir} ${frame.kind.padEnd(6, " ")}  ${payload}`;
  }).join("\n");
}
function formatOpen(demo) {
  if (demo.transport === "sse") {
    return `GET ${demo.path}
Accept: text/event-stream`;
  }
  return `WebSocket ${demo.path}
(JSON-RPC stream over WS \u2014 fetch capture \u043D\u0435 \u0432\u0438\u0434\u0438\u0442 \u043A\u0430\u0434\u0440\u044B)`;
}
async function collectTicks(open, limit) {
  const ac = new AbortController();
  const items = [];
  try {
    for await (const item of open(ac.signal)) {
      items.push(item);
      if (items.length >= limit) {
        break;
      }
    }
  } finally {
    ac.abort();
  }
  return items;
}
async function collectTimed(open, limit) {
  const ac = new AbortController();
  const items = [];
  const elapsed = [];
  const started = performance.now();
  try {
    for await (const item of open(ac.signal)) {
      items.push(item);
      elapsed.push(Math.round(performance.now() - started));
      if (items.length >= limit) {
        break;
      }
    }
  } finally {
    ac.abort();
  }
  return { items, elapsed };
}

// live.ts
var liveWSPath = "/api/v1/ws/live";
var liveSSEPath = "/api/v1/sse/live/subscribe";
function subscribeDemo(transport, method, path, symbol, token, ticks, elapsed) {
  const timeline = [
    { t: 0, dir: "\u2192", kind: "open", detail: path },
    { t: 0, dir: "\u2192", kind: "call", detail: { method, params: { symbol, token } } }
  ];
  for (let i = 0; i < ticks.length; i++) {
    timeline.push({
      t: elapsed[i] ?? 0,
      dir: "\u2190",
      kind: "event",
      detail: { seq: i, ...ticks[i] }
    });
  }
  const lastAt = elapsed[elapsed.length - 1] ?? 0;
  timeline.push({ t: lastAt, dir: "\u2190", kind: "result", detail: { count: ticks.length } });
  return {
    transport,
    method,
    path,
    timeline,
    summary: {
      symbol,
      ticks: ticks.length,
      prices: ticks.map((tick) => tick.price),
      durationMs: lastAt
    }
  };
}
var liveCases = [
  {
    id: "live.subscribe",
    contractId: "Live",
    title: "SSE server-stream subscribe",
    method: "SSE",
    path: liveSSEPath,
    demo: "stream",
    detail: "\u041A\u043E\u0442\u0438\u0440\u043E\u0432\u043A\u0438 \u0441\u0442\u0440\u0438\u043C\u044F\u0442\u0441\u044F \u043A\u043B\u0438\u0435\u043D\u0442\u0443 \u043F\u043E SSE: \u0442\u0440\u0438 \u0442\u0438\u043A\u0430 \u0441 \u0440\u0430\u0441\u0442\u0443\u0449\u0435\u0439 \u0446\u0435\u043D\u043E\u0439, \u0437\u0430\u0442\u0435\u043C count. stream=server \u2192 AsyncGenerator; X-Live-Token explicit \u043D\u0435 \u043F\u043E\u043F\u0430\u0434\u0430\u0435\u0442 \u0432 JSON params \u0438 \u0438\u0434\u0451\u0442 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u043E\u043C fetch. \u041E\u0442\u043C\u0435\u043D\u0430 \u2014 AbortSignal (\u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442 fetch \u0438 reader).",
    contract: "// @tg stream=server\n// @tg sse-path=/sse/live/subscribe\n// @tg http-headers=token|X-Live-Token|explicit\nSubscribe(ctx context.Context, symbol string, token string) (ticks <-chan dto.Tick, count int, err error)",
    clientCall: 'for await (const tick of client.live().subscribeSSE("BTC", "tok", signal))',
    run: async ({ endpoint: endpoint2 }) => {
      const { items, elapsed } = await collectTimed(
        (signal) => makeClient(endpoint2).live().subscribeSSE("BTC", "tok", signal),
        3
      );
      expect(items.length === 3, `expected 3 ticks, got ${items.length}`);
      expect(items[0].symbol === "BTC" && items[0].meta === "tok", "tick mismatch");
      expect(items[0].price < items[1].price && items[1].price < items[2].price, "prices should rise");
      return subscribeDemo("sse", "live.subscribe", liveSSEPath, "BTC", "tok", items, elapsed);
    }
  },
  {
    id: "live.ingest",
    contractId: "Live",
    title: "WS client-stream ingest",
    method: "WS",
    path: liveWSPath,
    demo: "stream",
    detail: "\u041A\u043B\u0438\u0435\u043D\u0442 \u0448\u043B\u0451\u0442 \u043F\u043E\u0442\u043E\u043A samples; \u0441\u0435\u0440\u0432\u0435\u0440 \u043E\u0442\u0432\u0435\u0447\u0430\u0435\u0442 accepted/rejected. \u0412 timeline: \u0438\u0441\u0445\u043E\u0434\u044F\u0449\u0438\u0435 \u2192 sample \u0438 \u0444\u0438\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u2190 result. AbortSignal \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442 WS.",
    contract: "// @tg stream=client\nIngest(ctx context.Context, batchID string, samples <-chan dto.Sample) (accepted int, rejected int, err error)",
    clientCall: "await client.live().ingest(batchID, samples, signal)",
    run: async ({ endpoint: endpoint2 }) => {
      const samples = [
        { name: "a", value: 1 },
        { name: "", value: 2 }
      ];
      async function* source() {
        for (const sample of samples) {
          yield sample;
        }
      }
      const ac = new AbortController();
      const started = performance.now();
      let result;
      try {
        result = await makeClient(endpoint2).live().ingest("batch-1", source(), ac.signal);
      } finally {
        ac.abort();
      }
      const durationMs = Math.round(performance.now() - started);
      expect(result.accepted === 1 && result.rejected === 1, `unexpected ${JSON.stringify(result)}`);
      const timeline = [
        { t: 0, dir: "\u2192", kind: "open", detail: liveWSPath },
        { t: 0, dir: "\u2192", kind: "call", detail: { method: "live.ingest", params: { batchID: "batch-1" } } },
        { t: 0, dir: "\u2192", kind: "sample", detail: samples[0] },
        { t: 0, dir: "\u2192", kind: "sample", detail: samples[1] },
        { t: durationMs, dir: "\u2190", kind: "result", detail: result }
      ];
      return {
        transport: "ws",
        method: "live.ingest",
        path: liveWSPath,
        timeline,
        summary: { ...result, batchID: "batch-1", durationMs }
      };
    }
  },
  {
    id: "live.chat",
    contractId: "Live",
    title: "WS bidi chat",
    method: "WS",
    path: liveWSPath,
    demo: "stream",
    detail: "\u0414\u0432\u0443\u0441\u0442\u043E\u0440\u043E\u043D\u043D\u0438\u0439 \u0447\u0430\u0442 \u043D\u0430 \u043E\u0434\u043D\u043E\u043C WS: \u2192 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u043A\u043B\u0438\u0435\u043D\u0442\u0430, \u2190 echo \u0441 \u043F\u0440\u0435\u0444\u0438\u043A\u0441\u043E\u043C room. stream=bidi \u0441\u0432\u044F\u0437\u044B\u0432\u0430\u0435\u0442 in/out \u043A\u0430\u043D\u0430\u043B\u044B. AbortSignal \u043E\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u0442 producer \u0438 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0441\u043E\u043A\u0435\u0442.",
    contract: "// @tg stream=bidi\nChat(ctx context.Context, room string, in <-chan dto.ChatIn) (out <-chan dto.ChatOut, err error)",
    clientCall: "for await (const out of client.live().chat(room, input, signal))",
    run: async ({ endpoint: endpoint2 }) => {
      const inputs = [{ text: "hi" }, { text: "ping" }];
      async function* source() {
        for (const msg of inputs) {
          yield msg;
        }
      }
      const { items, elapsed } = await collectTimed(
        (signal) => makeClient(endpoint2).live().chat("room1", source(), signal),
        2
      );
      expect(items.length === 2, `expected 2 chat outs, got ${items.length}`);
      expect(items[0].text === "room1:hi" && items[0].echo === true, `unexpected ${JSON.stringify(items[0])}`);
      expect(items[1].text === "room1:ping", `unexpected ${JSON.stringify(items[1])}`);
      const timeline = [
        { t: 0, dir: "\u2192", kind: "open", detail: liveWSPath },
        { t: 0, dir: "\u2192", kind: "call", detail: { method: "live.chat", params: { room: "room1" } } }
      ];
      for (let i = 0; i < inputs.length; i++) {
        timeline.push({ t: elapsed[i] ?? 0, dir: "\u2192", kind: "msg", detail: inputs[i] });
        timeline.push({ t: elapsed[i] ?? 0, dir: "\u2190", kind: "echo", detail: items[i] });
      }
      return {
        transport: "ws",
        method: "live.chat",
        path: liveWSPath,
        timeline,
        summary: { room: "room1", messages: items.length, durationMs: elapsed[elapsed.length - 1] ?? 0 }
      };
    }
  }
];

// cookies.ts
async function withCookie(name, value, run) {
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/`;
  try {
    return await run();
  } finally {
    document.cookie = `${name}=; Max-Age=0; path=/`;
  }
}

// mapping.ts
async function oneTickMeta(endpoint2, run, headers = {}) {
  const ticks = await collectTicks((signal) => run(makeClient(endpoint2, headers), signal), 1);
  expect(ticks.length === 1, "expected one tick");
  return ticks[0];
}
var mappingCases = [
  {
    id: "liveMapping.headerBody",
    contractId: "LiveMapping",
    title: "SSE body header",
    method: "SSE",
    path: "/api/v1/sse/live-mapping/:room/header-body",
    detail: "\u0422\u043E\u043A\u0435\u043D \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u0432 params \u0438 \u043F\u0440\u0438 \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u043E\u0441\u0442\u0438 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0442\u044C\u0441\u044F \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u043E\u043C. \u0420\u0435\u0436\u0438\u043C body (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E) \u0434\u043B\u044F http-headers \u043D\u0430 stream=server.",
    contract: "// @tg stream=server\n// @tg sse-path=/sse/live-mapping/:room/header-body\n// @tg http-headers=token|X-Map-Token\nHeaderBody(ctx context.Context, room string, token string, symbol string) (ticks <-chan dto.Tick, err error)",
    clientCall: "client.liveMapping().headerBodySSE(room, token, symbol, signal)",
    run: async ({ endpoint: endpoint2 }) => {
      const tick = await oneTickMeta(
        endpoint2,
        (c, signal) => c.liveMapping().headerBodySSE("r1", "tok", "BTC", signal)
      );
      expect(tick.meta === "header-body:r1:tok", `meta=${tick.meta}`);
      return tick;
    }
  },
  {
    id: "liveMapping.headerImplicit",
    contractId: "LiveMapping",
    title: "SSE implicit header",
    method: "SSE",
    path: "/api/v1/sse/live-mapping/:room/header-implicit",
    detail: "Locale \u0437\u0430\u0434\u0430\u0451\u0442\u0441\u044F \u043D\u0430 \u0443\u0440\u043E\u0432\u043D\u0435 ClientOptions, \u0430 \u043D\u0435 \u043A\u0430\u0436\u0434\u043E\u0433\u043E stream-\u0432\u044B\u0437\u043E\u0432\u0430. implicit \u0443\u0431\u0438\u0440\u0430\u0435\u0442 locale \u0438\u0437 \u0441\u0438\u0433\u043D\u0430\u0442\u0443\u0440\u044B \u043A\u043B\u0438\u0435\u043D\u0442\u0430; playground \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u0442 X-Map-Locale \u0432 headers.",
    contract: "// @tg stream=server\n// @tg sse-path=/sse/live-mapping/:room/header-implicit\n// @tg http-headers=locale|X-Map-Locale|implicit\nHeaderImplicit(ctx context.Context, room string, locale string, symbol string) (ticks <-chan dto.Tick, err error)",
    clientCall: "client.liveMapping().headerImplicitSSE(room, symbol, signal) // + X-Map-Locale",
    run: async ({ endpoint: endpoint2 }) => {
      const tick = await oneTickMeta(
        endpoint2,
        (c, signal) => c.liveMapping().headerImplicitSSE("r1", "BTC", signal),
        { "X-Map-Locale": "ru" }
      );
      expect(tick.meta === "header-implicit:r1:ru", `meta=${tick.meta}`);
      return tick;
    }
  },
  {
    id: "liveMapping.cookieBody",
    contractId: "LiveMapping",
    title: "SSE body cookie",
    method: "SSE",
    path: "/api/v1/sse/live-mapping/:room/cookie-body",
    detail: "\u0421\u0441\u044B\u043B\u043A\u0430 ref \u043C\u043E\u0436\u0435\u0442 \u0438\u0434\u0442\u0438 \u0432 params \u0438 \u0434\u0443\u0431\u043B\u0438\u0440\u043E\u0432\u0430\u0442\u044C\u0441\u044F cookie LiveRef. \u0420\u0435\u0436\u0438\u043C body \u0434\u043B\u044F cookies \u043D\u0430 stream.",
    contract: "// @tg stream=server\n// @tg sse-path=/sse/live-mapping/:room/cookie-body\n// @tg http-cookies=ref|LiveRef\nCookieBody(ctx context.Context, room string, ref string, symbol string) (ticks <-chan dto.Tick, err error)",
    clientCall: "client.liveMapping().cookieBodySSE(room, ref, symbol, signal)",
    run: async ({ endpoint: endpoint2 }) => {
      const tick = await withCookie(
        "LiveRef",
        "ref-1",
        () => oneTickMeta(
          endpoint2,
          (c, signal) => c.liveMapping().cookieBodySSE("r1", "ref-1", "BTC", signal)
        )
      );
      expect(tick.meta === "cookie-body:r1:ref-1", `meta=${tick.meta}`);
      return tick;
    }
  },
  {
    id: "liveMapping.cookieImplicit",
    contractId: "LiveMapping",
    title: "SSE implicit cookie",
    method: "SSE",
    path: "/api/v1/sse/live-mapping/:room/cookie-implicit",
    detail: "\u0421\u0435\u0441\u0441\u0438\u044F \u0443\u0436\u0435 \u0432 cookie jar \u2014 \u043D\u0435 \u0442\u0430\u0449\u0438\u0442\u044C \u0435\u0451 \u0432 \u043A\u0430\u0436\u0434\u044B\u0439 \u0432\u044B\u0437\u043E\u0432 \u043A\u043B\u0438\u0435\u043D\u0442\u0430. implicit: session \u0442\u043E\u043B\u044C\u043A\u043E \u0438\u0437 LiveSession, \u0432 \u0441\u0438\u0433\u043D\u0430\u0442\u0443\u0440\u0435 client-ts \u0435\u0451 \u043D\u0435\u0442.",
    contract: "// @tg stream=server\n// @tg sse-path=/sse/live-mapping/:room/cookie-implicit\n// @tg http-cookies=session|LiveSession|implicit\nCookieImplicit(ctx context.Context, room string, session string, symbol string) (ticks <-chan dto.Tick, err error)",
    clientCall: "document.cookie=LiveSession=...; client.liveMapping().cookieImplicitSSE(..., signal)",
    run: async ({ endpoint: endpoint2 }) => {
      const tick = await withCookie(
        "LiveSession",
        "sess-2",
        () => oneTickMeta(
          endpoint2,
          (c, signal) => c.liveMapping().cookieImplicitSSE("r1", "BTC", signal)
        )
      );
      expect(tick.meta === "cookie-implicit:r1:sess-2", `meta=${tick.meta}`);
      return tick;
    }
  },
  {
    id: "liveMapping.queryExplicit",
    contractId: "LiveMapping",
    title: "SSE explicit query",
    method: "SSE",
    path: "/api/v1/sse/live-mapping/:room/query",
    detail: "\u0424\u0438\u043B\u044C\u0442\u0440 \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u0432 query string, \u043D\u0435 \u0432 JSON params. http-args \u0441 explicit \u043C\u0430\u043F\u0438\u0442 filter\u2192query \u043D\u0430 SSE/WS upgrade.",
    contract: "// @tg stream=server\n// @tg sse-path=/sse/live-mapping/:room/query\n// @tg http-args=filter|filter|explicit\nQueryExplicit(ctx context.Context, room string, filter string, symbol string) (ticks <-chan dto.Tick, err error)",
    clientCall: "client.liveMapping().queryExplicitSSE(room, filter, symbol, signal)",
    run: async ({ endpoint: endpoint2 }) => {
      const tick = await oneTickMeta(
        endpoint2,
        (c, signal) => c.liveMapping().queryExplicitSSE("r1", "f1", "BTC", signal)
      );
      expect(tick.meta === "query-explicit:r1:f1", `meta=${tick.meta}`);
      return tick;
    }
  },
  {
    id: "liveMapping.queryBody",
    contractId: "LiveMapping",
    title: "SSE body query",
    method: "SSE",
    path: "/api/v1/sse/live-mapping/:room/query-body",
    detail: "\u0424\u0438\u043B\u044C\u0442\u0440 \u0432 params \u0441 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u044B\u043C query overlay. \u0420\u0435\u0436\u0438\u043C body \u0434\u043B\u044F http-args \u043D\u0430 stream=server.",
    contract: "// @tg stream=server\n// @tg sse-path=/sse/live-mapping/:room/query-body\n// @tg http-args=filter|filter\nQueryBody(ctx context.Context, room string, filter string, symbol string) (ticks <-chan dto.Tick, err error)",
    clientCall: "client.liveMapping().queryBodySSE(room, filter, symbol, signal)",
    run: async ({ endpoint: endpoint2 }) => {
      const tick = await oneTickMeta(
        endpoint2,
        (c, signal) => c.liveMapping().queryBodySSE("r1", "f2", "BTC", signal)
      );
      expect(tick.meta === "query-body:r1:f2", `meta=${tick.meta}`);
      return tick;
    }
  },
  {
    id: "liveMapping.queryImplicit",
    contractId: "LiveMapping",
    title: "SSE implicit query",
    method: "SSE",
    path: "/api/v1/sse/live-mapping/:room/query-implicit",
    detail: "\u0424\u0438\u043B\u044C\u0442\u0440 \u0437\u0430\u0434\u0430\u0451\u0442 \u043E\u043A\u0440\u0443\u0436\u0435\u043D\u0438\u0435 \u0437\u0430\u043F\u0440\u043E\u0441\u0430, \u0430 \u043D\u0435 \u043A\u0430\u0436\u0434\u044B\u0439 \u0432\u044B\u0437\u043E\u0432 SDK. implicit \u0441\u043A\u0440\u044B\u0432\u0430\u0435\u0442 filter \u0438\u0437 client exchange; \u0432 \u0434\u0435\u043C\u043E \u0431\u0435\u0437 \u0432\u043D\u0435\u0448\u043D\u0435\u0433\u043E query \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u043F\u0443\u0441\u0442\u043E\u0435 \u2014 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u043C \u043F\u0440\u0435\u0444\u0438\u043A\u0441 meta.",
    contract: "// @tg stream=server\n// @tg sse-path=/sse/live-mapping/:room/query-implicit\n// @tg http-args=filter|filter|implicit\nQueryImplicit(ctx context.Context, room string, filter string, symbol string) (ticks <-chan dto.Tick, err error)",
    clientCall: "client.liveMapping().queryImplicitSSE(room, symbol, signal)",
    run: async ({ endpoint: endpoint2 }) => {
      const tick = await oneTickMeta(
        endpoint2,
        (c, signal) => c.liveMapping().queryImplicitSSE("r1", "BTC", signal)
      );
      expect(tick.meta.startsWith("query-implicit:r1:"), `meta=${tick.meta}`);
      return tick;
    }
  }
];

// matrix.ts
var matrixCases = [
  {
    id: "matrix.headerRequired",
    contractId: "Matrix",
    title: "Required explicit header",
    method: "GET",
    path: "/api/v1/annotations/header-required",
    detail: "\u041D\u0443\u0436\u043D\u043E \u043F\u0440\u0438\u043D\u044F\u0442\u044C \u0441\u0435\u043A\u0440\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0438\u0437 HTTP-\u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u0430 \u0438 \u043E\u0442\u043A\u043B\u043E\u043D\u0438\u0442\u044C \u0437\u0430\u043F\u0440\u043E\u0441 \u0431\u0435\u0437 \u043D\u0435\u0433\u043E. \u0420\u0435\u0436\u0438\u043C explicit \u0443\u0431\u0438\u0440\u0430\u0435\u0442 token \u0438\u0437 JSON body; token.required \u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u0432\u0430\u043B\u0438\u0434\u0430\u0446\u0438\u044E \u043D\u0430 server \u0438 required \u0432 swagger; client-ts \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0435\u0442 token \u0430\u0440\u0433\u0443\u043C\u0435\u043D\u0442\u043E\u043C \u043C\u0435\u0442\u043E\u0434\u0430.",
    contract: "// @tg http-method=GET\n// @tg http-path=/annotations/header-required\n// @tg http-headers=token|X-Auth-Token|explicit\n// @tg token.required\nHeaderRequired(ctx context.Context, token string) (ok bool, err error)",
    clientCall: 'await client.matrixHTTP().headerRequired("demo-token")',
    run: async ({ endpoint: endpoint2 }) => {
      const ok = await makeClient(endpoint2).matrixHTTP().headerRequired("demo-token");
      expect(ok === true, `expected true, got ${ok}`);
      return ok;
    }
  },
  {
    id: "matrix.cookieRequired",
    contractId: "Matrix",
    title: "Required explicit cookie",
    method: "GET",
    path: "/api/v1/annotations/cookie-required",
    detail: "\u0421\u0435\u0441\u0441\u0438\u044E \u043D\u0443\u0436\u043D\u043E \u0447\u0438\u0442\u0430\u0442\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u0438\u0437 cookie, \u0431\u0435\u0437 \u0434\u0443\u0431\u043B\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F \u0432 body. \u0412 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 Cookie-header \u0432\u0440\u0443\u0447\u043D\u0443\u044E \u043D\u0435 \u0437\u0430\u0434\u0430\u0442\u044C \u2014 playground \u0432\u044B\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 document.cookie (same-origin), \u0430 typed client \u0432\u0441\u0451 \u0440\u0430\u0432\u043D\u043E \u0432\u044B\u0437\u044B\u0432\u0430\u0435\u0442 cookieRequired(session).",
    contract: "// @tg http-method=GET\n// @tg http-path=/annotations/cookie-required\n// @tg http-cookies=session|SessionId|explicit\n// @tg session.required\nCookieRequired(ctx context.Context, session string) (ok bool, err error)",
    clientCall: 'await client.matrixHTTP().cookieRequired("sess-1")',
    run: async ({ endpoint: endpoint2 }) => {
      return withCookie("SessionId", "sess-1", async () => {
        const ok = await makeClient(endpoint2).matrixHTTP().cookieRequired("sess-1");
        expect(ok === true, `expected true, got ${ok}`);
        return ok;
      });
    }
  },
  {
    id: "matrix.queryOptional",
    contractId: "Matrix",
    title: "Optional query parameter",
    method: "GET",
    path: "/api/v1/annotations/query-optional",
    detail: "\u0424\u0438\u043B\u044C\u0442\u0440 \u0432 query \u043D\u0435\u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u0435\u043D: \u0443\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u044C *string \u043F\u043E\u0437\u0432\u043E\u043B\u044F\u0435\u0442 \u043D\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u0432\u0430\u0442\u044C \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440. server/client-ts/swagger \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u043D\u043E \u0442\u0440\u0430\u043A\u0442\u0443\u044E\u0442 \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F \u043A\u0430\u043A nil/omit.",
    contract: "// @tg http-method=GET\n// @tg http-path=/annotations/query-optional\n// @tg http-args=filter|filter\nQueryOptional(ctx context.Context, filter *string) (value string, err error)",
    clientCall: "await client.matrixHTTP().queryOptional()",
    run: async ({ endpoint: endpoint2 }) => {
      const value = await makeClient(endpoint2).matrixHTTP().queryOptional();
      expect(typeof value === "string", "expected string");
      return value;
    }
  },
  {
    id: "matrix.queryRequired",
    contractId: "Matrix",
    title: "Required query parameter",
    method: "GET",
    path: "/api/v1/annotations/query-required",
    detail: "\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440 q \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u0435\u043D: value type + q.required. \u0411\u0435\u0437 query server \u043E\u0442\u0432\u0435\u0447\u0430\u0435\u0442 \u043E\u0448\u0438\u0431\u043A\u043E\u0439 \u0432\u0430\u043B\u0438\u0434\u0430\u0446\u0438\u0438, swagger \u043F\u043E\u043C\u0435\u0447\u0430\u0435\u0442 \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440 \u043A\u0430\u043A required.",
    contract: "// @tg http-method=GET\n// @tg http-path=/annotations/query-required\n// @tg http-args=q|q\n// @tg q.required\nQueryRequired(ctx context.Context, q string) (value string, err error)",
    clientCall: 'await client.matrixHTTP().queryRequired("hello")',
    run: async ({ endpoint: endpoint2 }) => {
      const value = await makeClient(endpoint2).matrixHTTP().queryRequired("hello");
      expect(value.includes("hello") || value.length > 0, `unexpected ${value}`);
      return value;
    }
  },
  {
    id: "matrix.formBody",
    contractId: "Matrix",
    title: "Form-urlencoded body",
    method: "POST",
    path: "/api/v1/annotations/form",
    detail: "\u041D\u0443\u0436\u0435\u043D \u043A\u043B\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043A\u0438\u0439 HTML-form POST, \u0430 \u043D\u0435 JSON. requestContentType \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0435\u0442 codec; form:-\u0442\u0435\u0433\u0438 \u043F\u0435\u0440\u0435\u0438\u043C\u0435\u043D\u043E\u0432\u044B\u0432\u0430\u044E\u0442 \u043F\u043E\u043B\u044F wire (displayName / note).",
    contract: "// @tg http-method=POST\n// @tg http-path=/annotations/form\n// @tg requestContentType=application/x-www-form-urlencoded\n// @tg name.tags=form:displayName\n// @tg optionalNote.tags=form:note\nFormBody(ctx context.Context, name string, optionalNote *string) (displayName string, err error)",
    clientCall: 'await client.matrixHTTP().formBody("Ada", "note")',
    run: async ({ endpoint: endpoint2 }) => {
      const value = await makeClient(endpoint2).matrixHTTP().formBody("Ada", "note");
      expect(value.includes("Ada") || value.length > 0, `unexpected ${value}`);
      return value;
    }
  },
  {
    id: "matrix.postAnnotated",
    contractId: "Matrix",
    title: "Annotated DTO body",
    method: "POST",
    path: "/api/v1/annotations/dto",
    detail: "\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u043C JSON body \u0441\u043E \u0441\u043B\u043E\u0436\u043D\u044B\u043C DTO: field tags, omitempty, \u0441\u043A\u0440\u044B\u0442\u044B\u0435 \u043F\u043E\u043B\u044F. \u041E\u0434\u0438\u043D \u0438 \u0442\u043E\u0442 \u0436\u0435 dto.Annotated \u0434\u043E\u043B\u0436\u0435\u043D \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u043E \u0441\u0435\u0440\u0438\u0430\u043B\u0438\u0437\u043E\u0432\u0430\u0442\u044C\u0441\u044F \u0432 server, client-ts \u0438 swagger.",
    contract: "// @tg http-method=POST\n// @tg http-path=/annotations/dto\nPostAnnotated(ctx context.Context, body dto.Annotated) (result dto.Annotated, err error)",
    clientCall: "await client.matrixHTTP().postAnnotated({...})",
    run: async ({ endpoint: endpoint2 }) => {
      const body = sampleAnnotated();
      const result = await makeClient(endpoint2).matrixHTTP().postAnnotated(body);
      expect(result.id === body.id && result.name === body.name, "annotated mismatch");
      return result;
    }
  },
  {
    id: "matrix.inlineStructResult",
    contractId: "Matrix",
    title: "Inline struct response",
    method: "GET",
    path: "/api/v1/annotations/inline-struct",
    detail: "\u041E\u0442\u0432\u0435\u0442 \u043D\u0435 \u0434\u043E\u043B\u0436\u0435\u043D \u043E\u0431\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0442\u044C\u0441\u044F \u0432 \u043B\u0438\u0448\u043D\u0435\u0435 \u043F\u043E\u043B\u0435 result: json:inline \u0440\u0430\u0437\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442 \u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0443 \u043D\u0430 \u0432\u0435\u0440\u0445\u043D\u0438\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C JSON. client-ts \u0447\u0438\u0442\u0430\u0435\u0442 \u043F\u043E\u043B\u044F \u043D\u0430\u043F\u0440\u044F\u043C\u0443\u044E.",
    contract: "// @tg http-method=GET\n// @tg http-path=/annotations/inline-struct\n// @tg result.tags=json:inline\nInlineStructResult(ctx context.Context) (result dto.AnnotatedInline, err error)",
    clientCall: "await client.matrixHTTP().inlineStructResult()",
    run: async ({ endpoint: endpoint2 }) => {
      const result = await makeClient(endpoint2).matrixHTTP().inlineStructResult();
      expect(!!result, "empty inline result");
      return result;
    }
  },
  {
    id: "matrix.deprecatedOp",
    contractId: "Matrix",
    title: "Deprecated operation",
    method: "GET",
    path: "/api/v1/annotations/deprecated",
    detail: "\u041C\u0435\u0442\u043E\u0434 \u0435\u0449\u0451 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442, \u043D\u043E \u0435\u0433\u043E \u043D\u0435 \u0441\u0442\u043E\u0438\u0442 \u0440\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u043E\u0432\u0430\u0442\u044C. `@tg deprecated` \u043F\u043E\u043C\u0435\u0447\u0430\u0435\u0442 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u044E \u0432 swagger \u0438 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430\u0446\u0438\u0438 \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440\u043E\u0432.",
    contract: "// @tg http-method=GET\n// @tg http-path=/annotations/deprecated\n// @tg deprecated\nDeprecatedOp(ctx context.Context) (err error)",
    clientCall: "await client.matrixHTTP().deprecatedOp()",
    run: async ({ endpoint: endpoint2 }) => {
      await makeClient(endpoint2).matrixHTTP().deprecatedOp();
      return null;
    }
  },
  {
    id: "matrix.argDesc",
    contractId: "Matrix",
    title: "Argument description",
    method: "GET",
    path: "/api/v1/annotations/arg-desc",
    detail: "\u041D\u0443\u0436\u043D\u043E \u043E\u043F\u0438\u0441\u0430\u0442\u044C \u0430\u0440\u0433\u0443\u043C\u0435\u043D\u0442 \u0434\u043B\u044F swagger \u0431\u0435\u0437 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E\u0439 \u0441\u0445\u0435\u043C\u044B. Dot-notation token.desc / token.required \u043F\u043E\u043F\u0430\u0434\u0430\u0435\u0442 \u0432 OpenAPI parameter docs \u0438 \u0432\u0430\u043B\u0438\u0434\u0430\u0446\u0438\u044E.",
    contract: "// @tg http-method=GET\n// @tg http-path=/annotations/arg-desc\n// @tg http-headers=token|X-Token|explicit\n// @tg token.desc=`Bearer token from dot notation`\n// @tg token.required\nArgDesc(ctx context.Context, token string) (message string, err error)",
    clientCall: 'await client.matrixHTTP().argDesc("abc")',
    run: async ({ endpoint: endpoint2 }) => {
      const message = await makeClient(endpoint2).matrixHTTP().argDesc("abc");
      expect(typeof message === "string", "expected message");
      return message;
    }
  },
  {
    id: "matrix.methodSwaggerTags",
    contractId: "Matrix",
    title: "Method-level swagger tags",
    method: "GET",
    path: "/api/v1/annotations/method-tags",
    detail: "\u041E\u0434\u0438\u043D \u043C\u0435\u0442\u043E\u0434 \u043D\u0443\u0436\u043D\u043E \u0432\u044B\u043D\u0435\u0441\u0442\u0438 \u0432 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u0443\u044E \u0433\u0440\u0443\u043F\u043F\u0443 OpenAPI, \u043D\u0435 \u043C\u0435\u043D\u044F\u044F \u0442\u0435\u0433\u0438 \u0432\u0441\u0435\u0433\u043E \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0430. swaggerTags \u043D\u0430 \u043C\u0435\u0442\u043E\u0434\u0435 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u043D\u044B\u0435.",
    contract: "// @tg http-method=GET\n// @tg http-path=/annotations/method-tags\n// @tg swaggerTags=AnnotationsOverride\nMethodSwaggerTags(ctx context.Context) (tag string, err error)",
    clientCall: "await client.matrixHTTP().methodSwaggerTags()",
    run: async ({ endpoint: endpoint2 }) => {
      const tag = await makeClient(endpoint2).matrixHTTP().methodSwaggerTags();
      expect(tag === "AnnotationsOverride", `unexpected ${tag}`);
      return tag;
    }
  },
  {
    id: "matrix.inlineStatus",
    contractId: "Matrix",
    title: "HTTP inline single result",
    method: "GET",
    path: "/api/v1/annotations/inline-status",
    detail: "\u0415\u0434\u0438\u043D\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0439 \u0441\u043A\u0430\u043B\u044F\u0440\u043D\u044B\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u043D\u0435 \u0434\u043E\u043B\u0436\u0435\u043D \u0443\u0435\u0437\u0436\u0430\u0442\u044C \u0432 \u043E\u0431\u044A\u0435\u043A\u0442-\u043E\u0431\u0451\u0440\u0442\u043A\u0443. enableInlineSingle \u043E\u0442\u0434\u0430\u0451\u0442 \u0441\u0442\u0440\u043E\u043A\u0443 status \u043A\u0430\u043A \u0442\u0435\u043B\u043E JSON-\u0441\u0442\u0440\u043E\u043A\u0438/\u0441\u043A\u0430\u043B\u044F\u0440.",
    contract: "// @tg http-method=GET\n// @tg http-path=/annotations/inline-status\n// @tg enableInlineSingle\nInlineStatus(ctx context.Context) (status string, err error)",
    clientCall: "await client.matrixHTTP().inlineStatus()",
    run: async ({ endpoint: endpoint2 }) => {
      const status = await makeClient(endpoint2).matrixHTTP().inlineStatus();
      expect(typeof status === "string" && status.length > 0, `unexpected ${status}`);
      return status;
    }
  },
  {
    id: "matrix.resultHeader",
    contractId: "Matrix",
    title: "Result mapped to response header",
    method: "GET",
    path: "/api/v1/annotations/result-header",
    detail: "\u041A\u043E\u0440\u0440\u0435\u043B\u044F\u0446\u0438\u043E\u043D\u043D\u044B\u0439 id \u0443\u0434\u043E\u0431\u043D\u0435\u0435 \u043E\u0442\u0434\u0430\u0442\u044C \u0432 response header, \u0430 \u043D\u0435 \u0432 JSON. http-headers \u043D\u0430 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u0435: server \u043F\u0438\u0448\u0435\u0442 X-Correlation-Id, client-ts \u0447\u0438\u0442\u0430\u0435\u0442 \u0435\u0433\u043E \u043E\u0431\u0440\u0430\u0442\u043D\u043E \u0432 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u043C\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435.",
    contract: "// @tg http-method=GET\n// @tg http-path=/annotations/result-header\n// @tg http-headers=correlationId|X-Correlation-Id\nResultHeader(ctx context.Context) (correlationId string, err error)",
    clientCall: "await client.matrixHTTP().resultHeader()",
    run: async ({ endpoint: endpoint2 }) => {
      const id = await makeClient(endpoint2).matrixHTTP().resultHeader();
      expect(typeof id === "string" && id.length > 0, `unexpected ${id}`);
      return id;
    }
  },
  {
    id: "matrix.formRoundTrip",
    contractId: "Matrix",
    title: "Form-urlencoded request and response",
    method: "POST",
    path: "/api/v1/annotations/form-roundtrip",
    detail: "\u0418 request, \u0438 response \u2014 application/x-www-form-urlencoded. client-ts \u043A\u043E\u0434\u0438\u0440\u0443\u0435\u0442 URLSearchParams \u0438 \u043F\u0430\u0440\u0441\u0438\u0442 \u043E\u0442\u0432\u0435\u0442 \u0447\u0435\u0440\u0435\u0437 parseFormValue.",
    contract: "// @tg requestContentType=application/x-www-form-urlencoded\n// @tg responseContentType=application/x-www-form-urlencoded\nFormRoundTrip(ctx context.Context, name string, note *string) (displayName string, err error)",
    clientCall: 'await client.matrixHTTP().formRoundTrip("Ada", "note")',
    run: async ({ endpoint: endpoint2 }) => {
      const value = await makeClient(endpoint2).matrixHTTP().formRoundTrip("Ada", "note");
      expect(value.includes("Ada"), `unexpected ${value}`);
      return value;
    }
  },
  {
    id: "matrix.resultIDsHeader",
    contractId: "Matrix",
    title: "CSV ids in response header",
    method: "GET",
    path: "/api/v1/annotations/result-ids-header",
    detail: '\u0421\u043F\u0438\u0441\u043E\u043A id \u043E\u0442\u0434\u0430\u0451\u0442\u0441\u044F \u0432 X-Item-Ids \u043A\u0430\u043A CSV. client-ts \u0432\u044B\u0437\u044B\u0432\u0430\u0435\u0442 parseCSVFormValue(..., "number") \u0438 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 number[].',
    contract: "// @tg http-headers=ids|X-Item-Ids\nResultIDsHeader(ctx context.Context) (ids []int64, err error)",
    clientCall: "await client.matrixHTTP().resultIDsHeader()",
    run: async ({ endpoint: endpoint2 }) => {
      const ids = await makeClient(endpoint2).matrixHTTP().resultIDsHeader();
      expect(Array.isArray(ids) && ids?.length === 3 && ids[0] === 4 && ids[2] === 18, `ids=${JSON.stringify(ids)}`);
      return ids;
    }
  },
  {
    id: "matrix.parseHeader",
    contractId: "Matrix",
    title: "Strict Parse typed header",
    method: "GET",
    path: "/api/v1/annotations/parse-header",
    detail: "\u0414\u043E\u043C\u0435\u043D\u043D\u044B\u0439 token.Code \u0441 Parse(string): \u043D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u043E\u0435/\u043F\u0443\u0441\u0442\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u043D\u0430 server \u0434\u0430\u0451\u0442 \u043E\u0448\u0438\u0431\u043A\u0443, \u0430 \u043D\u0435 zero-value. \u0412 TS \u0442\u0438\u043F \u2014 branded string alias.",
    contract: "// @tg http-headers=code|X-Parse-Code|explicit\nParseHeader(ctx context.Context, code token.Code) (value string, err error)",
    clientCall: 'await client.matrixHTTP().parseHeader("c-1")',
    run: async ({ endpoint: endpoint2 }) => {
      const value = await makeClient(endpoint2).matrixHTTP().parseHeader("c-1");
      expect(value === "c-1", `unexpected ${value}`);
      return value;
    }
  }
];

// modes.ts
var modeCases = [
  {
    id: "modes.bodyHeader",
    contractId: "Modes",
    title: "header mode=body (default)",
    method: "POST",
    path: "/api/v1/modes/body-header",
    detail: "\u0422\u043E\u043A\u0435\u043D \u043C\u043E\u0436\u0435\u0442 \u0436\u0438\u0442\u044C \u0438 \u0432 JSON, \u0438 \u0432 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u0435 X-Token (overlay). \u0411\u0435\u0437 \u044F\u0432\u043D\u043E\u0433\u043E mode \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442\u0441\u044F body: \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0441\u0435\u0440\u0438\u0430\u043B\u0438\u0437\u0443\u0435\u0442\u0441\u044F \u0432 params/body \u0438 \u043F\u0440\u0438 \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u043E\u0441\u0442\u0438 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F header.",
    contract: "// @tg http-method=POST\n// @tg http-path=/modes/body-header\n// @tg http-headers=token|X-Token\nBodyHeader(ctx context.Context, token string, body dto.Item) (ok bool, err error)",
    clientCall: 'await client.modesHTTP().bodyHeader("tok", item)',
    run: async ({ endpoint: endpoint2 }) => {
      const ok = await makeClient(endpoint2).modesHTTP().bodyHeader("tok", sampleItem());
      expect(ok === true, `expected true, got ${ok}`);
      return ok;
    }
  },
  {
    id: "modes.implicitHeader",
    contractId: "Modes",
    title: "header mode=implicit",
    method: "GET",
    path: "/api/v1/modes/implicit-header",
    detail: "Locale \u0437\u0430\u0434\u0430\u0451\u0442 \u0438\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430 \u043A\u043B\u0438\u0435\u043D\u0442\u0430, \u0430 \u043D\u0435 \u043A\u0430\u0436\u0434\u044B\u0439 \u0432\u044B\u0437\u043E\u0432 \u043C\u0435\u0442\u043E\u0434\u0430. implicit \u0441\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0430\u0440\u0433\u0443\u043C\u0435\u043D\u0442 \u0438\u0437 exchange: \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0431\u0435\u0440\u0451\u0442\u0441\u044F \u0438\u0437 X-Locale (ClientOptions.headers).",
    contract: "// @tg http-method=GET\n// @tg http-path=/modes/implicit-header\n// @tg http-headers=locale|X-Locale|implicit\nImplicitHeader(ctx context.Context, locale string) (value string, err error)",
    clientCall: 'new Client(url, {headers:{"X-Locale":"ru-RU"}}).modesHTTP().implicitHeader()',
    run: async ({ endpoint: endpoint2 }) => {
      const value = await makeClient(endpoint2).modesHTTP().implicitHeader();
      expect(value === "ru-RU", `expected ru-RU, got ${value}`);
      return value;
    }
  },
  {
    id: "modes.explicitCookie",
    contractId: "Modes",
    title: "cookie mode=explicit",
    method: "GET",
    path: "/api/v1/modes/explicit-cookie",
    detail: "\u0421\u0435\u0441\u0441\u0438\u044E \u043D\u0435\u043B\u044C\u0437\u044F \u0434\u0443\u0431\u043B\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0432 JSON body. explicit cookie \u0447\u0438\u0442\u0430\u0435\u0442 SessionRef \u0442\u043E\u043B\u044C\u043A\u043E \u0438\u0437 cookie jar / Cookie header.",
    contract: "// @tg http-method=GET\n// @tg http-path=/modes/explicit-cookie\n// @tg http-cookies=session|SessionRef|explicit\nExplicitCookie(ctx context.Context, session string) (ok bool, err error)",
    clientCall: 'await client.modesHTTP().explicitCookie("s-1")',
    run: async ({ endpoint: endpoint2 }) => {
      return withCookie("SessionRef", "s-1", async () => {
        const ok = await makeClient(endpoint2).modesHTTP().explicitCookie("s-1");
        expect(ok === true, `expected true, got ${ok}`);
        return ok;
      });
    }
  },
  {
    id: "modes.bodyCookie",
    contractId: "Modes",
    title: "cookie mode=body",
    method: "POST",
    path: "/api/v1/modes/body-cookie",
    detail: "\u0421\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u0441\u0435\u0441\u0441\u0438\u044E \u043C\u043E\u0436\u0435\u0442 \u0438\u0434\u0442\u0438 \u0432 JSON (ref) \u0441 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u044B\u043C cookie overlay. \u0420\u0435\u0436\u0438\u043C body \u2014 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u0434\u043B\u044F http-cookies \u0431\u0435\u0437 explicit/implicit.",
    contract: "// @tg http-method=POST\n// @tg http-path=/modes/body-cookie\n// @tg http-cookies=ref|SessionRef\nBodyCookie(ctx context.Context, ref string, body dto.Item) (ok bool, err error)",
    clientCall: 'await client.modesHTTP().bodyCookie("ref-1", item)',
    run: async ({ endpoint: endpoint2 }) => {
      const ok = await makeClient(endpoint2).modesHTTP().bodyCookie("ref-1", sampleItem());
      expect(ok === true, `expected true, got ${ok}`);
      return ok;
    }
  },
  {
    id: "modes.explicitHeader",
    contractId: "Modes",
    title: "header mode=explicit",
    method: "GET",
    path: "/api/v1/modes/explicit-header",
    detail: "\u0422\u043E\u043A\u0435\u043D \u0442\u043E\u043B\u044C\u043A\u043E \u0438\u0437 X-Token, \u0431\u0435\u0437 JSON body. explicit \u0443\u0431\u0438\u0440\u0430\u0435\u0442 \u043F\u043E\u043B\u0435 \u0438\u0437 exchange body \u0438 \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u0442 \u0430\u0440\u0433\u0443\u043C\u0435\u043D\u0442 \u0432 \u0441\u0438\u0433\u043D\u0430\u0442\u0443\u0440\u0443 client-ts.",
    contract: "// @tg http-method=GET\n// @tg http-path=/modes/explicit-header\n// @tg http-headers=token|X-Token|explicit\nExplicitHeader(ctx context.Context, token string) (ok bool, err error)",
    clientCall: 'await client.modesHTTP().explicitHeader("tok")',
    run: async ({ endpoint: endpoint2 }) => {
      const ok = await makeClient(endpoint2).modesHTTP().explicitHeader("tok");
      expect(ok === true, `expected true, got ${ok}`);
      return ok;
    }
  },
  {
    id: "modes.implicitCookie",
    contractId: "Modes",
    title: "cookie mode=implicit",
    method: "GET",
    path: "/api/v1/modes/implicit-cookie",
    detail: "\u0421\u0435\u0441\u0441\u0438\u044F \u0443\u0436\u0435 \u0432 cookie jar \u2014 \u043D\u0435 \u0442\u0430\u0449\u0438\u0442\u044C \u0435\u0451 \u0432 \u043A\u0430\u0436\u0434\u044B\u0439 \u0432\u044B\u0437\u043E\u0432. implicit \u0441\u043A\u0440\u044B\u0432\u0430\u0435\u0442 session \u0438\u0437 \u0441\u0438\u0433\u043D\u0430\u0442\u0443\u0440\u044B client-ts.",
    contract: "// @tg http-method=GET\n// @tg http-path=/modes/implicit-cookie\n// @tg http-cookies=session|SessionRef|implicit\nImplicitCookie(ctx context.Context, session string) (ok bool, err error)",
    clientCall: "document.cookie=SessionRef=...; client.modesHTTP().implicitCookie()",
    run: async ({ endpoint: endpoint2 }) => {
      return withCookie("SessionRef", "s-imp", async () => {
        const ok = await makeClient(endpoint2).modesHTTP().implicitCookie();
        expect(ok === true, `expected true, got ${ok}`);
        return ok;
      });
    }
  },
  {
    id: "modes.explicitArgs",
    contractId: "Modes",
    title: "query mode=explicit",
    method: "GET",
    path: "/api/v1/modes/explicit-query",
    detail: "Query-\u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440 q \u0442\u043E\u043B\u044C\u043A\u043E \u0438\u0437 URL, \u043D\u0435 \u0438\u0437 JSON. http-args|explicit \u2014 \u043F\u043E\u043B\u043D\u044B\u0439 \u0430\u043D\u0430\u043B\u043E\u0433 header/cookie modes \u0434\u043B\u044F query.",
    contract: "// @tg http-method=GET\n// @tg http-path=/modes/explicit-query\n// @tg http-args=q|q|explicit\nExplicitArgs(ctx context.Context, q string) (value string, err error)",
    clientCall: 'await client.modesHTTP().explicitArgs("q1")',
    run: async ({ endpoint: endpoint2 }) => {
      const value = await makeClient(endpoint2).modesHTTP().explicitArgs("q1");
      expect(value === "q1", `unexpected ${value}`);
      return value;
    }
  },
  {
    id: "modes.implicitArgs",
    contractId: "Modes",
    title: "query mode=implicit",
    method: "GET",
    path: "/api/v1/modes/implicit-query",
    detail: "filter \u0441\u043A\u0440\u044B\u0442 \u0438\u0437 client exchange; \u0431\u0435\u0437 \u0438\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u043D\u043E\u0433\u043E query server \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442 \u043F\u0443\u0441\u0442\u043E\u0435 \u0438 \u043E\u0442\u0434\u0430\u0451\u0442 default-filter.",
    contract: "// @tg http-method=GET\n// @tg http-path=/modes/implicit-query\n// @tg http-args=filter|filter|implicit\nImplicitArgs(ctx context.Context, filter string) (value string, err error)",
    clientCall: "await client.modesHTTP().implicitArgs()",
    run: async ({ endpoint: endpoint2 }) => {
      const value = await makeClient(endpoint2).modesHTTP().implicitArgs();
      expect(value === "default-filter", `unexpected ${value}`);
      return value;
    }
  },
  {
    id: "modes.bodyArgs",
    contractId: "Modes",
    title: "query mode=body",
    method: "POST",
    path: "/api/v1/modes/body-query",
    detail: "q \u043C\u043E\u0436\u0435\u0442 \u0438\u0434\u0442\u0438 \u0432 query \u0441 overlay; body mode \u2014 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u0434\u043B\u044F http-args.",
    contract: "// @tg http-method=POST\n// @tg http-path=/modes/body-query\n// @tg http-args=q|q\nBodyArgs(ctx context.Context, q string, body dto.Item) (ok bool, err error)",
    clientCall: 'await client.modesHTTP().bodyArgs("q", item)',
    run: async ({ endpoint: endpoint2 }) => {
      const ok = await makeClient(endpoint2).modesHTTP().bodyArgs("q", sampleItem());
      expect(ok === true, `expected true, got ${ok}`);
      return ok;
    }
  }
];

// overrides.ts
var overrideCases = [
  {
    id: "overrides.customPing",
    contractId: "Overrides",
    title: "custom Fiber handler=",
    method: "GET",
    path: "/api/v1/overrides/ping",
    detail: "\u0418\u043D\u043E\u0433\u0434\u0430 \u043D\u0443\u0436\u0435\u043D \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E \u0441\u0432\u043E\u0439 Fiber-handler (\u043D\u0435\u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u043D\u044B\u0439 \u043E\u0442\u0432\u0435\u0442, \u0440\u0435\u0434\u0438\u0440\u0435\u043A\u0442, middleware). handler= \u043F\u043E\u0434\u043C\u0435\u043D\u044F\u0435\u0442 \u0441\u0433\u0435\u043D\u0435\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A, \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442 \u0438 client-ts \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u043F\u0440\u0435\u0436\u043D\u0438\u043C\u0438.",
    contract: "// @tg http-method=GET\n// @tg http-path=/overrides/ping\n// @tg handler=demo/internal/fiberhooks:PingHandler\nCustomPing(ctx context.Context) (message string, err error)",
    clientCall: "await client.overridesHTTP().customPing()",
    run: async ({ endpoint: endpoint2 }) => {
      const message = await makeClient(endpoint2).overridesHTTP().customPing();
      expect(message === "pong", `expected pong, got ${message}`);
      return message;
    }
  },
  {
    id: "overrides.customEcho",
    contractId: "Overrides",
    title: "custom http-response=",
    method: "GET",
    path: "/api/v1/overrides/echo",
    detail: "\u0421\u0435\u0440\u0432\u0438\u0441 \u043E\u0442\u0440\u0430\u0431\u0430\u0442\u044B\u0432\u0430\u0435\u0442 \u043A\u0430\u043A \u043E\u0431\u044B\u0447\u043D\u043E, \u043D\u043E \u0437\u0430\u043F\u0438\u0441\u0430\u0442\u044C HTTP-\u043E\u0442\u0432\u0435\u0442 \u043D\u0443\u0436\u043D\u043E \u0438\u043D\u0430\u0447\u0435 (\u043A\u0430\u0441\u0442\u043E\u043C\u043D\u044B\u0439 status/body). http-response= \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u0441\u0432\u043E\u0439 writer \u043F\u043E\u0441\u043B\u0435 \u0432\u044B\u0437\u043E\u0432\u0430 \u043C\u0435\u0442\u043E\u0434\u0430.",
    contract: "// @tg http-method=GET\n// @tg http-path=/overrides/echo\n// @tg http-args=text|text\n// @tg http-response=demo/internal/fiberhooks:EchoResponseHandler\nCustomEcho(ctx context.Context, text string) (echo string, err error)",
    clientCall: 'await client.overridesHTTP().customEcho("echo-me")',
    run: async ({ endpoint: endpoint2 }) => {
      const echo = await makeClient(endpoint2).overridesHTTP().customEcho("echo-me");
      expect(echo === "echo-me", `unexpected ${echo}`);
      return echo;
    }
  }
];

// highlight.ts
function escapeHtml(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}
function prettyJson(text) {
  try {
    return JSON.stringify(JSON.parse(text), null, 2);
  } catch {
    return text;
  }
}
function highlightJson(text) {
  const pretty = prettyJson(text);
  return escapeHtml(pretty).replace(
    /("(?:\\.|[^"\\])*")\s*:|\b(true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|"(?:\\.|[^"\\])*"/g,
    (match, key) => {
      if (key) {
        return `<span class="tok-key">${key}</span>:`;
      }
      if (match === "true" || match === "false") {
        return `<span class="tok-bool">${match}</span>`;
      }
      if (match === "null") {
        return `<span class="tok-null">${match}</span>`;
      }
      if (match.startsWith('"')) {
        return `<span class="tok-str">${match}</span>`;
      }
      return `<span class="tok-num">${match}</span>`;
    }
  );
}
function highlightXml(text) {
  return escapeHtml(text).replace(/(&lt;!--[\s\S]*?--&gt;)/g, `<span class="tok-comment">$1</span>`).replace(/(&lt;\/?[a-zA-Z_][\w:.-]*)/g, `<span class="tok-tag">$1</span>`).replace(/([a-zA-Z_:][\w:.-]*)=/g, `<span class="tok-attr">$1</span>=`);
}
function parkAndHighlight(escaped, steps, keywords) {
  const slots = [];
  const park = (html) => {
    const index = slots.length;
    slots.push(html);
    return `\uE000${index}\uE001`;
  };
  let out = escaped;
  for (const step of steps) {
    out = out.replace(step.pattern, (match) => park(`<span class="${step.cssClass}">${match}</span>`));
  }
  out = out.replace(keywords, `<span class="tok-kw">$1</span>`);
  return out.replace(/\uE000(\d+)\uE001/g, (_match, index) => slots[Number(index)]);
}
function highlightGo(text) {
  return parkAndHighlight(
    escapeHtml(text),
    [
      { pattern: /(\/\/.*)$/gm, cssClass: "tok-comment" },
      { pattern: /("(?:\\.|[^"\\])*")/g, cssClass: "tok-str" }
    ],
    /\b(type|interface|func|return|error|string|bool|context)\b/g
  );
}
function highlightTs(text) {
  return parkAndHighlight(
    escapeHtml(text),
    [
      { pattern: /(\/\/.*)$/gm, cssClass: "tok-comment" },
      { pattern: /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/g, cssClass: "tok-str" }
    ],
    /\b(await|const|async|new|return|true|false|null)\b/g
  );
}
function highlightHttp(text) {
  const lines = text.split("\n");
  return lines.map((line, index) => {
    if (index === 0) {
      return `<span class="tok-kw">${escapeHtml(line)}</span>`;
    }
    const idx = line.indexOf(":");
    if (idx > 0 && !line.startsWith("{") && !line.startsWith("<")) {
      const name = escapeHtml(line.slice(0, idx));
      const value = escapeHtml(line.slice(idx));
      return `<span class="tok-key">${name}</span>${value}`;
    }
    if (line.trim().startsWith("{") || line.trim().startsWith("[")) {
      return highlightJson(line);
    }
    if (line.trim().startsWith("<")) {
      return highlightXml(line);
    }
    return escapeHtml(line);
  }).join("\n");
}
function detectLang(text, hint) {
  const trimmed = text.trim();
  if (hint === "go" || hint === "typescript" || hint === "http" || hint === "xml" || hint === "json" || hint === "text") {
    return hint;
  }
  if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
    return "json";
  }
  if (trimmed.startsWith("<")) {
    return "xml";
  }
  if (/^(GET|POST|PUT|PATCH|DELETE|OPTIONS|HTTP)\b/.test(trimmed)) {
    return "http";
  }
  return "text";
}
function highlight(text, lang) {
  if (!text) {
    return `<span class="tok-null">(empty)</span>`;
  }
  const resolved = lang ?? detectLang(text);
  switch (resolved) {
    case "json":
      return highlightJson(text);
    case "xml":
      return highlightXml(text);
    case "go":
      return highlightGo(text);
    case "typescript":
      return highlightTs(text);
    case "http":
      return highlightHttp(text);
    default:
      return escapeHtml(text);
  }
}

// links.ts
var externalLinks = [
  { label: "Tool Gateway (tg)", href: "https://github.com/seniorGolang/tg" },
  { label: "tgp-go plugins", href: "https://github.com/seniorGolang/tgp-go" }
];

// capture.ts
function headersObject(headers) {
  const out = {};
  if (!headers) {
    return out;
  }
  const h = new Headers(headers);
  h.forEach((value, key) => {
    out[key] = value;
  });
  return out;
}
async function bodyText(body) {
  if (body == null) {
    return "";
  }
  if (typeof body === "string") {
    return body;
  }
  if (body instanceof URLSearchParams) {
    return body.toString();
  }
  if (body instanceof Blob) {
    return body.text();
  }
  if (body instanceof FormData) {
    const parts = [];
    body.forEach((value, key) => {
      if (typeof value === "string") {
        parts.push(`${key}=${value}`);
      } else {
        parts.push(`${key}=<file ${value.name || "blob"} ${value.size}b>`);
      }
    });
    return parts.join("\n");
  }
  if (body instanceof ArrayBuffer) {
    return new TextDecoder().decode(body);
  }
  if (ArrayBuffer.isView(body)) {
    return new TextDecoder().decode(new Uint8Array(body.buffer, body.byteOffset, body.byteLength));
  }
  if (typeof ReadableStream !== "undefined" && body instanceof ReadableStream) {
    return "<stream>";
  }
  return String(body);
}
function toError(err) {
  if (err instanceof Error) {
    return err;
  }
  if (err && typeof err === "object") {
    const record = err;
    if (record.message != null) {
      const message = String(record.message);
      if (record.code != null && record.code !== "") {
        return new Error(`${String(record.code)}: ${message}`);
      }
      return new Error(message);
    }
    try {
      return new Error(JSON.stringify(err));
    } catch {
      return new Error(String(err));
    }
  }
  return new Error(String(err));
}
async function withCapture(run) {
  const original = globalThis.fetch.bind(globalThis);
  let request;
  let response;
  globalThis.fetch = (async (input, init) => {
    const req = new Request(input, init);
    request = {
      method: req.method,
      url: req.url,
      headers: headersObject(req.headers),
      body: await bodyText(init?.body ?? null)
    };
    const res = await original(input, init);
    const clone = res.clone();
    let text = "";
    try {
      text = await clone.text();
    } catch {
      text = "<unreadable body>";
    }
    response = {
      status: res.status,
      headers: headersObject(res.headers),
      body: text
    };
    return res;
  });
  try {
    const value = await run();
    return { value, request, response };
  } catch (err) {
    return { error: toError(err), request, response };
  } finally {
    globalThis.fetch = original;
  }
}
function formatExchange(request, response) {
  const reqLines = [];
  if (request) {
    reqLines.push(`${request.method} ${request.url}`);
    for (const [key, value] of Object.entries(request.headers)) {
      reqLines.push(`${key}: ${value}`);
    }
    if (request.body) {
      reqLines.push("");
      reqLines.push(request.body);
    }
  }
  const resLines = [];
  if (response) {
    resLines.push(`HTTP ${response.status}`);
    for (const [key, value] of Object.entries(response.headers)) {
      resLines.push(`${key}: ${value}`);
    }
    if (response.body) {
      resLines.push("");
      resLines.push(response.body);
    }
  }
  return { req: reqLines.join("\n"), res: resLines.join("\n") };
}

// runner.ts
function stringifyValue(value) {
  if (value === void 0) {
    return "";
  }
  if (typeof value === "string") {
    return value;
  }
  try {
    return JSON.stringify(value, null, 2);
  } catch {
    return String(value);
  }
}
function createRunner() {
  const states = /* @__PURE__ */ new Map();
  const getState = (caseId) => {
    return states.get(caseId) ?? { status: "idle" };
  };
  const runOne = async (item, endpoint2) => {
    states.set(item.id, { status: "run" });
    const started = performance.now();
    const captured = await withCapture(() => item.run({ endpoint: endpoint2 }));
    const ms = Math.round(performance.now() - started);
    const exchange = formatExchange(captured.request, captured.response);
    if (captured.error) {
      const state2 = {
        status: "fail",
        ms,
        error: captured.error.message,
        requestText: exchange.req || void 0,
        responseText: exchange.res || void 0
      };
      states.set(item.id, state2);
      return state2;
    }
    if (isStreamDemo(captured.value)) {
      const state2 = {
        status: "ok",
        ms,
        requestText: exchange.req || formatOpen(captured.value),
        responseText: exchange.res || void 0,
        streamText: formatTimeline(captured.value.timeline),
        valueText: stringifyValue(captured.value.summary)
      };
      states.set(item.id, state2);
      return state2;
    }
    const state = {
      status: "ok",
      ms,
      requestText: exchange.req || void 0,
      responseText: exchange.res || void 0,
      valueText: stringifyValue(captured.value)
    };
    states.set(item.id, state);
    return state;
  };
  const runContract = async (contractId, cases2, endpoint2, onUpdate) => {
    const items = cases2.filter((item) => item.contractId === contractId);
    for (const item of items) {
      await runOne(item, endpoint2);
      onUpdate();
    }
  };
  const runAll = async (cases2, endpoint2, onUpdate) => {
    for (const item of cases2) {
      await runOne(item, endpoint2);
      onUpdate();
    }
  };
  return { getState, runOne, runContract, runAll };
}
function contractStats(runner2, cases2, contractId) {
  const items = cases2.filter((item) => item.contractId === contractId);
  let ok = 0;
  let fail = 0;
  let run = 0;
  for (const item of items) {
    const state = runner2.getState(item.id);
    if (state.status === "ok") {
      ok += 1;
    } else if (state.status === "fail") {
      fail += 1;
    } else if (state.status === "run") {
      run += 1;
    }
  }
  return { total: items.length, ok, fail, run };
}

// render.ts
function statusClass(status) {
  if (status === "ok" || status === "fail" || status === "run") {
    return status;
  }
  return "";
}
function statusText(state) {
  if (state.status === "idle") {
    return "\u043D\u0435 \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u043B\u0441\u044F";
  }
  if (state.status === "run") {
    return "\u0432\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442\u0441\u044F\u2026";
  }
  if (state.status === "ok") {
    return `ok \xB7 ${state.ms ?? 0} ms`;
  }
  return `fail \xB7 ${state.ms ?? 0} ms \xB7 ${state.error ?? ""}`;
}
function renderSidebar(root, contracts2, cases2, activeId, runner2, onSelect) {
  const nav = document.createElement("div");
  nav.className = "side-nav";
  const title = document.createElement("div");
  title.className = "side-title";
  title.textContent = "\u041A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u044B";
  nav.appendChild(title);
  for (const contract of contracts2) {
    const stats = contractStats(runner2, cases2, contract.id);
    let dotStatus = "idle";
    if (stats.run > 0) {
      dotStatus = "run";
    } else if (stats.fail > 0) {
      dotStatus = "fail";
    } else if (stats.ok === stats.total && stats.total > 0) {
      dotStatus = "ok";
    } else if (stats.ok > 0) {
      dotStatus = "ok";
    }
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "side-item" + (contract.id === activeId ? " active" : "");
    btn.innerHTML = `<span class="dot ${statusClass(dotStatus)}"></span><span>${contract.title}</span><span class="side-stats">${stats.ok}/${stats.total}</span>`;
    btn.addEventListener("click", () => onSelect(contract.id));
    nav.appendChild(btn);
  }
  const links = document.createElement("nav");
  links.className = "side-links";
  const linksTitle = document.createElement("div");
  linksTitle.className = "side-title";
  linksTitle.textContent = "\u0421\u0441\u044B\u043B\u043A\u0438";
  links.appendChild(linksTitle);
  for (const item of externalLinks) {
    const a = document.createElement("a");
    a.className = "side-link";
    a.href = item.href;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = item.label;
    links.appendChild(a);
  }
  root.replaceChildren(nav, links);
}
function renderMain(root, contract, cases2, runner2, busy2, onRunOne, onRunContract) {
  const items = cases2.filter((item) => item.contractId === contract.id);
  const head = document.createElement("section");
  head.className = "contract-head";
  head.innerHTML = `<h1>${contract.title}</h1><p>${contract.summary}</p><div class="chips">${contract.plugins.map((p) => `<span class="chip">${p}</span>`).join("")}</div><div class="contract-tools"></div>`;
  const tools = head.querySelector(".contract-tools");
  const runContractBtn = document.createElement("button");
  runContractBtn.type = "button";
  runContractBtn.className = "btn primary";
  runContractBtn.textContent = "Run contract";
  runContractBtn.disabled = busy2;
  runContractBtn.addEventListener("click", onRunContract);
  tools.appendChild(runContractBtn);
  root.replaceChildren(head);
  for (const item of items) {
    const state = runner2.getState(item.id);
    const card = document.createElement("article");
    card.className = "case";
    card.id = item.id;
    const top = document.createElement("div");
    top.className = "case-top";
    top.innerHTML = `<span class="badge ${item.method}">${item.method}</span><span class="path">${item.path}</span>`;
    card.appendChild(top);
    const title = document.createElement("h2");
    title.textContent = item.title;
    card.appendChild(title);
    const detail = document.createElement("p");
    detail.className = "detail";
    detail.textContent = item.detail;
    card.appendChild(detail);
    const ann = document.createElement("div");
    ann.className = "code-block";
    ann.innerHTML = `<div class="label">\u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442 \xB7 go</div><pre><code>${highlight(item.contract, "go")}</code></pre>`;
    card.appendChild(ann);
    const call = document.createElement("div");
    call.className = "code-block";
    call.innerHTML = `<div class="label">client-ts</div><pre><code>${highlight(item.clientCall, "typescript")}</code></pre>`;
    card.appendChild(call);
    const actions = document.createElement("div");
    actions.className = "case-actions";
    const runBtn = document.createElement("button");
    runBtn.type = "button";
    runBtn.className = "btn sm primary";
    runBtn.textContent = "\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C";
    runBtn.disabled = busy2;
    runBtn.addEventListener("click", () => onRunOne(item.id));
    const status = document.createElement("span");
    status.className = "status " + statusClass(state.status);
    status.textContent = statusText(state);
    actions.append(runBtn, status);
    card.appendChild(actions);
    const panels = document.createElement("div");
    const stream = item.demo === "stream" || Boolean(state.streamText);
    panels.className = "panels" + (stream ? " stream" : "");
    if (stream) {
      panels.innerHTML = `<div class="panel"><h3>\u0422\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442</h3><pre><code>${highlight(state.requestText || "", "http")}</code></pre></div><div class="panel"><h3>\u041F\u043E\u0442\u043E\u043A</h3><pre><code>${highlight(state.streamText || "", "json")}</code></pre></div><div class="panel"><h3>\u0418\u0442\u043E\u0433</h3><pre><code>${highlight(state.valueText || "", "json")}</code></pre></div>`;
    } else {
      const answer = state.responseText || state.valueText || "";
      panels.innerHTML = `<div class="panel"><h3>\u0417\u0430\u043F\u0440\u043E\u0441</h3><pre><code>${highlight(state.requestText || "", "http")}</code></pre></div><div class="panel"><h3>\u041E\u0442\u0432\u0435\u0442</h3><pre><code>${highlight(answer, "http")}</code></pre></div>`;
    }
    card.appendChild(panels);
    root.appendChild(card);
  }
}

// rest.ts
var restCases = [
  {
    id: "rest.getByPath",
    contractId: "REST",
    title: "GET path parameter",
    method: "GET",
    path: "/api/v1/item/:id",
    detail: "\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0440\u0435\u0441\u0443\u0440\u0441\u0430 \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u0447\u0430\u0441\u0442\u044C\u044E URL, \u0430 \u043D\u0435 query. http-path \u0441 :id \u0434\u0430\u0451\u0442 path-param \u0432 Fiber, typed getByPath(id) \u0432 client-ts \u0438 path parameter \u0432 swagger.",
    contract: "// @tg http-method=GET\n// @tg http-path=/item/:id\nGetByPath(ctx context.Context, id string) (item *dto.Item, err error)",
    clientCall: 'await client.restHTTP().getByPath("demo-id")',
    run: async ({ endpoint: endpoint2 }) => {
      const item = await makeClient(endpoint2).restHTTP().getByPath("demo-id");
      expect(!!item && item.id === "demo-id", "path item mismatch");
      return item;
    }
  },
  {
    id: "rest.getByQuery",
    contractId: "REST",
    title: "GET query parameter",
    method: "GET",
    path: "/api/v1/REST/getByQuery",
    detail: "\u041F\u043E\u0438\u0441\u043A \u0431\u0435\u0437 \u044F\u0432\u043D\u043E\u0433\u043E path: http-args \u043C\u0430\u043F\u0438\u0442 q \u0432 query string, \u0430 \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440 \u0441\u0430\u043C \u0441\u0442\u0440\u043E\u0438\u0442 \u043C\u0430\u0440\u0448\u0440\u0443\u0442 \u0438\u0437 \u0438\u043C\u0435\u043D\u0438 \u043C\u0435\u0442\u043E\u0434\u0430.",
    contract: "// @tg http-method=GET\n// @tg http-args=q|q\nGetByQuery(ctx context.Context, q string) (items []dto.Item, err error)",
    clientCall: 'await client.restHTTP().getByQuery("find-me")',
    run: async ({ endpoint: endpoint2 }) => {
      const items = await makeClient(endpoint2).restHTTP().getByQuery("find-me");
      expect(!!items && items[0]?.name === "find-me", "query items mismatch");
      return items;
    }
  },
  {
    id: "rest.postBody",
    contractId: "REST",
    title: "POST JSON body",
    method: "POST",
    path: "/api/v1/item",
    detail: "\u0421\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u0440\u0435\u0441\u0443\u0440\u0441\u0430 \u0447\u0435\u0440\u0435\u0437 JSON body. server \u0434\u0435\u043A\u043E\u0434\u0438\u0440\u0443\u0435\u0442 DTO, \u0441\u0435\u0440\u0432\u0438\u0441\u0443 \u043E\u0442\u0434\u0430\u0451\u0442 \u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0443, client-ts \u0441\u0435\u0440\u0438\u0430\u043B\u0438\u0437\u0443\u0435\u0442 Item \u0432 \u0442\u0435\u043B\u043E \u0437\u0430\u043F\u0440\u043E\u0441\u0430.",
    contract: "// @tg http-method=POST\n// @tg http-path=/item\nPostBody(ctx context.Context, body dto.Item) (item *dto.Item, err error)",
    clientCall: 'await client.restHTTP().postBody({id:"demo-1", name:"playground"})',
    run: async ({ endpoint: endpoint2 }) => {
      const body = sampleItem();
      const item = await makeClient(endpoint2).restHTTP().postBody(body);
      expect(!!item && item.id === body.id, "post body mismatch");
      return item;
    }
  },
  {
    id: "rest.put",
    contractId: "REST",
    title: "PUT path + body",
    method: "PUT",
    path: "/api/v1/item/:id",
    detail: "\u041F\u043E\u043B\u043D\u0430\u044F \u0437\u0430\u043C\u0435\u043D\u0430 \u0440\u0435\u0441\u0443\u0440\u0441\u0430: id \u0432 path, \u043D\u043E\u0432\u043E\u0435 \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u0432 JSON body. \u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u043C, \u0447\u0442\u043E path \u0438 body \u0436\u0438\u0432\u0443\u0442 \u0432 \u043E\u0434\u043D\u043E\u043C \u043C\u0435\u0442\u043E\u0434\u0435 \u0431\u0435\u0437 \u043A\u043E\u043D\u0444\u043B\u0438\u043A\u0442\u043E\u0432 \u043C\u0430\u043F\u043F\u0438\u043D\u0433\u0430.",
    contract: "// @tg http-method=PUT\n// @tg http-path=/item/:id\nPut(ctx context.Context, id string, body dto.Item) (item *dto.Item, err error)",
    clientCall: 'await client.restHTTP().put("id-1", {id:"id-1", name:"upd"})',
    run: async ({ endpoint: endpoint2 }) => {
      const item = await makeClient(endpoint2).restHTTP().put("id-1", { id: "id-1", name: "upd" });
      expect(!!item && item.name === "upd", "put mismatch");
      return item;
    }
  },
  {
    id: "rest.patch",
    contractId: "REST",
    title: "PATCH query + body",
    method: "PATCH",
    path: "/api/v1/REST/patch",
    detail: "\u0427\u0430\u0441\u0442\u0438\u0447\u043D\u043E\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435: id \u0443\u0434\u043E\u0431\u043D\u0435\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u0442\u044C query (http-args), \u0430 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u2014 \u0432 body. \u0422\u0438\u043F\u0438\u0447\u043D\u044B\u0439 PATCH-\u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442 \u0431\u0435\u0437 path-param.",
    contract: "// @tg http-method=PATCH\n// @tg http-args=id|id\nPatch(ctx context.Context, id string, body dto.Item) (item *dto.Item, err error)",
    clientCall: 'await client.restHTTP().patch("id-2", {id:"id-2", name:"patched"})',
    run: async ({ endpoint: endpoint2 }) => {
      const item = await makeClient(endpoint2).restHTTP().patch("id-2", { id: "id-2", name: "patched" });
      expect(!!item && item.name === "patched", "patch mismatch");
      return item;
    }
  },
  {
    id: "rest.delete",
    contractId: "REST",
    title: "DELETE path",
    method: "DELETE",
    path: "/api/v1/item/:id",
    detail: "\u0423\u0434\u0430\u043B\u0435\u043D\u0438\u0435 \u0431\u0435\u0437 \u0442\u0435\u043B\u0430 \u043E\u0442\u0432\u0435\u0442\u0430/\u0437\u0430\u043F\u0440\u043E\u0441\u0430. \u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u043C \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0443 http-method=DELETE \u0438 path-param.",
    contract: "// @tg http-method=DELETE\n// @tg http-path=/item/:id\nDelete(ctx context.Context, id string) (err error)",
    clientCall: 'await client.restHTTP().delete("gone")',
    run: async ({ endpoint: endpoint2 }) => {
      await makeClient(endpoint2).restHTTP().delete("gone");
      return null;
    }
  },
  {
    id: "rest.getWithHeader",
    contractId: "REST",
    title: "explicit header arg",
    method: "GET",
    path: "/api/v1/with-header",
    detail: "\u041A\u0430\u0441\u0442\u043E\u043C\u043D\u044B\u0439 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A \u043D\u0435\u043B\u044C\u0437\u044F \u043A\u043B\u0430\u0441\u0442\u044C \u0432 JSON. explicit mode \u0447\u0438\u0442\u0430\u0435\u0442 X-Custom \u0442\u043E\u043B\u044C\u043A\u043E \u0438\u0437 header \u0438 \u043E\u0442\u0434\u0430\u0451\u0442 \u0435\u0433\u043E \u0430\u0440\u0433\u0443\u043C\u0435\u043D\u0442\u043E\u043C client-ts.",
    contract: "// @tg http-method=GET\n// @tg http-path=/with-header\n// @tg http-headers=xCustom|X-Custom|explicit\nGetWithHeader(ctx context.Context, xCustom string) (value string, err error)",
    clientCall: 'await client.restHTTP().getWithHeader("hdr-val")',
    run: async ({ endpoint: endpoint2 }) => {
      const value = await makeClient(endpoint2).restHTTP().getWithHeader("hdr-val");
      expect(value === "hdr-val", `unexpected ${value}`);
      return value;
    }
  },
  {
    id: "rest.getWithCookie",
    contractId: "REST",
    title: "explicit cookie arg",
    method: "GET",
    path: "/api/v1/with-cookie",
    detail: "\u0421\u0435\u0441\u0441\u0438\u044F \u043F\u0440\u0438\u0445\u043E\u0434\u0438\u0442 cookie SessionId. \u0412 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 playground \u0432\u044B\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 cookie same-origin, client \u0432\u044B\u0437\u044B\u0432\u0430\u0435\u0442 getWithCookie.",
    contract: "// @tg http-method=GET\n// @tg http-path=/with-cookie\n// @tg http-cookies=session|SessionId|explicit\nGetWithCookie(ctx context.Context, session string) (value string, err error)",
    clientCall: 'await client.restHTTP().getWithCookie("cookie-val")',
    run: async ({ endpoint: endpoint2 }) => {
      return withCookie("SessionId", "cookie-val", async () => {
        const value = await makeClient(endpoint2).restHTTP().getWithCookie("cookie-val");
        expect(value === "cookie-val", `unexpected ${value}`);
        return value;
      });
    }
  },
  {
    id: "rest.upload",
    contractId: "REST",
    title: "stream upload (io.Reader)",
    method: "POST",
    path: "/api/v1/stream/upload",
    detail: "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u043B\u044C\u043D\u044B\u0435 \u0431\u0430\u0439\u0442\u044B \u043E\u0434\u043D\u0438\u043C \u043F\u043E\u0442\u043E\u043A\u043E\u043C, \u0431\u0435\u0437 multipart. io.Reader \u043D\u0430 \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u0435 \u2192 \u0441\u044B\u0440\u043E\u0435 \u0442\u0435\u043B\u043E \u0437\u0430\u043F\u0440\u043E\u0441\u0430; client-ts \u0448\u043B\u0451\u0442 Blob.",
    contract: "// @tg http-method=POST\n// @tg http-path=/stream/upload\nUpload(ctx context.Context, file io.Reader) (result string, err error)",
    clientCall: 'await client.restHTTP().upload(new Blob(["raw-bytes"]))',
    run: async ({ endpoint: endpoint2 }) => {
      const result = await makeClient(endpoint2).restHTTP().upload(sampleBlob("raw-bytes"));
      expect(result === "uploaded:raw-bytes", `unexpected ${result}`);
      return result;
    }
  },
  {
    id: "rest.download",
    contractId: "REST",
    title: "stream download (io.ReadCloser)",
    method: "GET",
    path: "/api/v1/stream/download",
    detail: "\u041E\u0442\u0434\u0430\u0442\u044C \u0444\u0430\u0439\u043B \u043E\u0434\u043D\u0438\u043C \u043F\u043E\u0442\u043E\u043A\u043E\u043C \u0441 \u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u044B\u043C Content-Type. io.ReadCloser + responseContentType \u2192 Blob \u043D\u0430 \u0441\u0442\u043E\u0440\u043E\u043D\u0435 client-ts.",
    contract: "// @tg http-method=GET\n// @tg http-path=/stream/download\n// @tg responseContentType=application/octet-stream\nDownload(ctx context.Context) (file io.ReadCloser, err error)",
    clientCall: "await client.restHTTP().download()",
    run: async ({ endpoint: endpoint2 }) => {
      const file = await makeClient(endpoint2).restHTTP().download();
      const text = await blobText(file);
      expect(text === "e2e-download-body", `unexpected ${text}`);
      return text;
    }
  },
  {
    id: "rest.pipe",
    contractId: "REST",
    title: "pipe request\u2192response stream",
    method: "POST",
    path: "/api/v1/stream/pipe",
    detail: "\u041F\u0440\u043E\u0433\u043D\u0430\u0442\u044C \u043F\u043E\u0442\u043E\u043A \u0447\u0435\u0440\u0435\u0437 \u0441\u0435\u0440\u0432\u0438\u0441 \u0431\u0435\u0437 JSON DTO: \u0432\u0445\u043E\u0434\u043D\u043E\u0439 Reader \u0441\u0440\u0430\u0437\u0443 \u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0441\u044F \u043E\u0442\u0432\u0435\u0442\u043D\u044B\u043C ReadCloser. \u041D\u0443\u0436\u043D\u043E \u0434\u043B\u044F proxy/\u0442\u0440\u0430\u043D\u0441\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u0439 \u0431\u0430\u0439\u0442\u043E\u0432.",
    contract: "// @tg http-method=POST\n// @tg http-path=/stream/pipe\n// @tg requestContentType=application/octet-stream\n// @tg responseContentType=application/octet-stream\nPipe(ctx context.Context, in io.Reader) (out io.ReadCloser, err error)",
    clientCall: 'await client.restHTTP().pipe(new Blob(["payload"]))',
    run: async ({ endpoint: endpoint2 }) => {
      const out = await makeClient(endpoint2).restHTTP().pipe(sampleBlob("payload"));
      const text = await blobText(out);
      expect(text === "e2e-pipe:payload", `unexpected ${text}`);
      return text;
    }
  },
  {
    id: "rest.multipartUpload",
    contractId: "REST",
    title: "multipart single part",
    method: "POST",
    path: "/api/v1/upload",
    detail: "\u041E\u0434\u0438\u043D \u0444\u0430\u0439\u043B \u043A\u0430\u043A \u0447\u0430\u0441\u0442\u044C multipart/form-data (\u0438\u043C\u044F \u0447\u0430\u0441\u0442\u0438, content-type). http-multipart + http-part-* \u0437\u0430\u0434\u0430\u044E\u0442 wire-\u0444\u043E\u0440\u043C\u0443 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E \u043E\u0442 \u043E\u0431\u044B\u0447\u043D\u043E\u0433\u043E body stream.",
    contract: "// @tg http-method=POST\n// @tg http-path=/upload\n// @tg http-multipart\n// @tg http-part-name=file|file\n// @tg http-part-content=file|application/octet-stream\nMultipartUpload(ctx context.Context, file io.Reader) (id string, err error)",
    clientCall: 'await client.restHTTP().multipartUpload(new Blob(["part"]))',
    run: async ({ endpoint: endpoint2 }) => {
      const id = await makeClient(endpoint2).restHTTP().multipartUpload(sampleBlob("part"));
      expect(id === "e2e-upload-1", `unexpected ${id}`);
      return id;
    }
  },
  {
    id: "rest.multipartUploadMulti",
    contractId: "REST",
    title: "multipart multiple parts",
    method: "POST",
    path: "/api/v1/upload-multi",
    detail: "\u041D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0444\u0430\u0439\u043B\u043E\u0432 \u0432 \u043E\u0434\u043D\u043E\u043C \u0437\u0430\u043F\u0440\u043E\u0441\u0435 \u0441 \u0440\u0430\u0437\u043D\u044B\u043C\u0438 \u0438\u043C\u0435\u043D\u0430\u043C\u0438 \u0447\u0430\u0441\u0442\u0435\u0439 \u0438 content-type. \u0413\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440 \u0441\u043E\u0431\u0438\u0440\u0430\u0435\u0442 multipart \u0438\u0437 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u0438\u0445 io.Reader.",
    contract: "// @tg http-method=POST\n// @tg http-path=/upload-multi\n// @tg http-part-name=partA|partA,partB|partB\n// @tg http-part-content=partA|text/plain,partB|application/octet-stream\nMultipartUploadMulti(ctx context.Context, partA io.Reader, partB io.Reader) (id string, err error)",
    clientCall: "await client.restHTTP().multipartUploadMulti(a, b)",
    run: async ({ endpoint: endpoint2 }) => {
      const id = await makeClient(endpoint2).restHTTP().multipartUploadMulti(
        sampleBlob("A", "text/plain"),
        sampleBlob("B")
      );
      expect(id === "e2e-upload-multi-1", `unexpected ${id}`);
      return id;
    }
  },
  {
    id: "rest.downloadMultipart",
    contractId: "REST",
    title: "multipart response",
    method: "GET",
    path: "/api/v1/download-multi",
    detail: "\u041E\u0442\u0432\u0435\u0442 \u0442\u043E\u0436\u0435 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C multipart: \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E ReadCloser \u2192 \u0447\u0430\u0441\u0442\u0438 \u0444\u043E\u0440\u043C\u044B. client-ts \u0440\u0430\u0437\u0431\u0438\u0440\u0430\u0435\u0442 FormData \u0438 \u043E\u0442\u0434\u0430\u0451\u0442 \u0442\u0438\u043F\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0435 \u0447\u0430\u0441\u0442\u0438.",
    contract: "// @tg http-method=GET\n// @tg http-path=/download-multi\n// @tg http-part-name=part1|part1,part2|part2\n// @tg http-part-content=part1|text/plain,part2|application/octet-stream\nDownloadMultipart(ctx context.Context) (part1 io.ReadCloser, part2 io.ReadCloser, err error)",
    clientCall: "await client.restHTTP().downloadMultipart()",
    run: async ({ endpoint: endpoint2 }) => {
      const parts = await makeClient(endpoint2).restHTTP().downloadMultipart();
      const p1 = await blobText(parts.part1);
      const p2 = await blobText(parts.part2);
      expect(p1 === "e2e-part1" && p2 === "e2e-part2", `parts ${p1}/${p2}`);
      return { part1: p1, part2: p2 };
    }
  },
  {
    id: "rest.postWithSuccess",
    contractId: "REST",
    title: "http-success=201",
    method: "POST",
    path: "/api/v1/created",
    detail: "\u0421\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u0440\u0435\u0441\u0443\u0440\u0441\u0430 \u0434\u043E\u043B\u0436\u043D\u043E \u043E\u0442\u0432\u0435\u0447\u0430\u0442\u044C 201, \u0430 \u043D\u0435 200 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E. http-success=201 \u0444\u0438\u043A\u0441\u0438\u0440\u0443\u0435\u0442 \u043A\u043E\u0434 \u043D\u0430 server; client-ts \u043E\u0436\u0438\u0434\u0430\u0435\u0442 \u0438\u043C\u0435\u043D\u043D\u043E \u0435\u0433\u043E.",
    contract: "// @tg http-method=POST\n// @tg http-path=/created\n// @tg http-success=201\nPostWithSuccess(ctx context.Context, body dto.Item) (item *dto.Item, err error)",
    clientCall: 'await client.restHTTP().postWithSuccess({id:"n", name:"new"})',
    run: async ({ endpoint: endpoint2 }) => {
      const item = await makeClient(endpoint2).restHTTP().postWithSuccess({ id: "n", name: "new" });
      expect(!!item && item.id === "n", "created mismatch");
      return item;
    }
  },
  {
    id: "rest.returnsError",
    contractId: "REST",
    title: "typed HTTP error mapping",
    method: "GET",
    path: "/api/v1/error",
    detail: "\u0414\u043E\u043C\u0435\u043D\u043D\u0430\u044F \u043E\u0448\u0438\u0431\u043A\u0430 errs.NotFound \u0434\u043E\u043B\u0436\u043D\u0430 \u0441\u0442\u0430\u0442\u044C \u043F\u043E\u043D\u044F\u0442\u043D\u044B\u043C HTTP-\u043E\u0442\u0432\u0435\u0442\u043E\u043C, \u0430 \u043D\u0435 500. client-ts \u0434\u0435\u043A\u043E\u0434\u0438\u0440\u0443\u0435\u0442 \u0442\u0435\u043B\u043E \u0447\u0435\u0440\u0435\u0437 httpErrorDecoder \u0438 \u0431\u0440\u043E\u0441\u0430\u0435\u0442 \u0438\u0441\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435.",
    contract: "// @tg http-method=GET\n// @tg http-path=/error\nReturnsError(ctx context.Context) (err error)",
    clientCall: "await client.restHTTP().returnsError() // throws",
    run: async ({ endpoint: endpoint2 }) => {
      try {
        await makeClient(endpoint2).restHTTP().returnsError();
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        return { thrown: true, message };
      }
      throw new Error("expected HTTP error");
    }
  },
  {
    id: "rest.optionsProbe",
    contractId: "REST",
    title: "OPTIONS method",
    method: "OPTIONS",
    path: "/api/v1/item/options",
    detail: "\u0420\u0435\u0434\u043A\u0438\u0439, \u043D\u043E \u043D\u0443\u0436\u043D\u044B\u0439 \u0433\u043B\u0430\u0433\u043E\u043B OPTIONS \u0434\u043B\u044F CORS/probe. \u042F\u0432\u043D\u044B\u0439 http-method=OPTIONS \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u0443\u0435\u0442 \u043C\u0430\u0440\u0448\u0440\u0443\u0442 \u0431\u0435\u0437 \u0434\u043E\u0433\u0430\u0434\u043E\u043A \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440\u0430.",
    contract: "// @tg http-method=OPTIONS\n// @tg http-path=/item/options\nOptionsProbe(ctx context.Context) (err error)",
    clientCall: "await client.restHTTP().optionsProbe()",
    run: async ({ endpoint: endpoint2 }) => {
      await makeClient(endpoint2).restHTTP().optionsProbe();
      return null;
    }
  },
  {
    id: "rest.xmlRoundTrip",
    contractId: "REST",
    title: "XML request/response",
    method: "POST",
    path: "/api/v1/xml/echo",
    detail: "\u0418\u043D\u0442\u0435\u0433\u0440\u0430\u0446\u0438\u044F \u0441 XML-\u043A\u043B\u0438\u0435\u043D\u0442\u0430\u043C\u0438: request/response \u043D\u0435 JSON. content-type application/xml \u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442 xml-\u0442\u0435\u0433\u0438 \u043D\u0430 server \u0438 fast-xml-parser \u0432 client-ts.",
    contract: "// @tg http-method=POST\n// @tg http-path=/xml/echo\n// @tg requestContentType=application/xml\n// @tg responseContentType=application/xml\nXmlRoundTrip(ctx context.Context, payload string) (out string, err error)",
    clientCall: 'await client.restHTTP().xmlRoundTrip("hi")',
    run: async ({ endpoint: endpoint2 }) => {
      const out = await makeClient(endpoint2).restHTTP().xmlRoundTrip("hi");
      expect(out.includes("hi"), `unexpected ${out}`);
      return out;
    }
  }
];

// rpc.ts
var rpcCases = [
  {
    id: "rpc.do",
    contractId: "RPC",
    title: "No-arg method",
    method: "RPC",
    path: "RPC.do",
    detail: "\u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u0431\u0435\u0437 \u0432\u0445\u043E\u0434\u043D\u044B\u0445 \u0434\u0430\u043D\u043D\u044B\u0445: \u043F\u0443\u0441\u0442\u043E\u0439 params object \u0438 void-\u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442. \u0411\u0430\u0437\u043E\u0432\u044B\u0439 \u043A\u0435\u0439\u0441 JSON-RPC \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0438 \u043C\u0435\u0442\u043E\u0434\u0430.",
    contract: "Do(ctx context.Context) (err error)",
    clientCall: "await client.rpc().do()",
    run: async ({ endpoint: endpoint2 }) => {
      await makeClient(endpoint2).rpc().do();
      return null;
    }
  },
  {
    id: "rpc.echo",
    contractId: "RPC",
    title: "Single string param",
    method: "RPC",
    path: "RPC.echo",
    detail: "\u041E\u0434\u0438\u043D \u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440 \u0432 params. \u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u043C, \u0447\u0442\u043E client-ts \u0438 server \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u043E \u043A\u043E\u0434\u0438\u0440\u0443\u044E\u0442 \u0441\u043A\u0430\u043B\u044F\u0440 msg.",
    contract: "Echo(ctx context.Context, msg string) (out string, err error)",
    clientCall: 'await client.rpc().echo("ping")',
    run: async ({ endpoint: endpoint2 }) => {
      const out = await makeClient(endpoint2).rpc().echo("ping");
      expect(out === "ping", `unexpected ${out}`);
      return out;
    }
  },
  {
    id: "rpc.add",
    contractId: "RPC",
    title: "Multiple params",
    method: "RPC",
    path: "RPC.add",
    detail: "\u041D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0430\u0440\u0433\u0443\u043C\u0435\u043D\u0442\u043E\u0432 \u0432 \u043E\u0434\u043D\u043E\u043C params object (a, b). \u041D\u0443\u0436\u043D\u043E \u0443\u0431\u0435\u0434\u0438\u0442\u044C\u0441\u044F, \u0447\u0442\u043E \u043F\u043E\u0440\u044F\u0434\u043E\u043A/\u0438\u043C\u0435\u043D\u0430 \u043F\u043E\u043B\u0435\u0439 \u043D\u0435 \u043B\u043E\u043C\u0430\u044E\u0442 \u0432\u044B\u0437\u043E\u0432.",
    contract: "Add(ctx context.Context, a int, b int) (sum int, err error)",
    clientCall: "await client.rpc().add(2, 3)",
    run: async ({ endpoint: endpoint2 }) => {
      const sum = await makeClient(endpoint2).rpc().add(2, 3);
      expect(sum === 5, `expected 5, got ${sum}`);
      return sum;
    }
  },
  {
    id: "rpc.inlineSingle",
    contractId: "RPC",
    title: "Inline single result",
    method: "RPC",
    path: "RPC.inlineSingle",
    detail: "\u0415\u0434\u0438\u043D\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u043D\u0435 \u0434\u043E\u043B\u0436\u0435\u043D \u043F\u0440\u044F\u0442\u0430\u0442\u044C\u0441\u044F \u0432 \u043E\u0431\u044A\u0435\u043A\u0442 {value:\u2026}. enableInlineSingle \u043E\u0442\u0434\u0430\u0451\u0442 \u0441\u043A\u0430\u043B\u044F\u0440 \u043D\u0430\u043F\u0440\u044F\u043C\u0443\u044E \u0432 JSON-RPC result.",
    contract: "// @tg enableInlineSingle\nInlineSingle(ctx context.Context) (value string, err error)",
    clientCall: "await client.rpc().inlineSingle()",
    run: async ({ endpoint: endpoint2 }) => {
      const value = await makeClient(endpoint2).rpc().inlineSingle();
      expect(value === "inline-value", `unexpected ${value}`);
      return value;
    }
  },
  {
    id: "rpc.returnsError",
    contractId: "RPC",
    title: "JSON-RPC application error",
    method: "RPC",
    path: "RPC.returnsError",
    detail: "\u0414\u043E\u043C\u0435\u043D\u043D\u0430\u044F \u043E\u0448\u0438\u0431\u043A\u0430 \u0434\u043E\u043B\u0436\u043D\u0430 \u043F\u0440\u0438\u0439\u0442\u0438 \u043A\u0430\u043A JSON-RPC error, \u0430 \u043D\u0435 \u043A\u0430\u043A \u0443\u0441\u043F\u0435\u0448\u043D\u044B\u0439 result. \u0421\u0435\u0440\u0432\u0438\u0441 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 errs.NotFound; client-ts \u0431\u0440\u043E\u0441\u0430\u0435\u0442 decoded error.",
    contract: "ReturnsError(ctx context.Context) (err error)",
    clientCall: "await client.rpc().returnsError()",
    run: async ({ endpoint: endpoint2 }) => {
      try {
        await makeClient(endpoint2).rpc().returnsError();
        throw new Error("expected NotFound error");
      } catch (err) {
        if (!(err instanceof Error)) {
          throw new Error(`expected Error instance, got ${typeof err}`);
        }
        if (err.message === "expected NotFound error") {
          throw err;
        }
        const text = err.message.toLowerCase();
        expect(text.includes("not found") || text.includes("notfound"), `unexpected error: ${err.message}`);
        return { error: err.message };
      }
    }
  },
  {
    id: "rpc.echoAnnotated",
    contractId: "RPC",
    title: "Annotated DTO round-trip",
    method: "RPC",
    path: "RPC.echoAnnotated",
    detail: "JSON-RPC \u0441 \u0430\u043D\u043D\u043E\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u043C DTO: field tags \u0438 \u0441\u043A\u0440\u044B\u0442\u044B\u0435 \u043F\u043E\u043B\u044F \u0434\u043E\u043B\u0436\u043D\u044B \u043F\u0435\u0440\u0435\u0436\u0438\u0442\u044C params/result. \u0422\u043E\u0442 \u0436\u0435 dto.Annotated, \u0447\u0442\u043E \u0438 \u0432 HTTP Matrix.",
    contract: "EchoAnnotated(ctx context.Context, payload dto.Annotated) (out dto.Annotated, err error)",
    clientCall: "await client.rpc().echoAnnotated(payload)",
    run: async ({ endpoint: endpoint2 }) => {
      const payload = sampleAnnotated();
      const out = await makeClient(endpoint2).rpc().echoAnnotated(payload);
      expect(out.id === payload.id && out.name === payload.name, "annotated mismatch");
      return out;
    }
  },
  {
    id: "rpc.secretGreeting",
    contractId: "RPC",
    title: "log-skip argument",
    method: "RPC",
    path: "RPC.secretGreeting",
    detail: "\u0421\u0435\u043A\u0440\u0435\u0442 \u043D\u0435\u043B\u044C\u0437\u044F \u043F\u0438\u0441\u0430\u0442\u044C \u0432 \u043B\u043E\u0433\u0438 middleware, \u043D\u043E \u0432 params \u043E\u043D \u043D\u0443\u0436\u0435\u043D. log-skip=secret \u0438\u0441\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u043F\u043E\u043B\u0435 \u0438\u0437 \u043B\u043E\u0433\u0430; name.desc \u043F\u043E\u043F\u0430\u0434\u0430\u0435\u0442 \u0432 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430\u0446\u0438\u044E \u0430\u0440\u0433\u0443\u043C\u0435\u043D\u0442\u0430.",
    contract: "// @tg log-skip=secret\n// @tg name.desc=`Display name for greeting`\nSecretGreeting(ctx context.Context, secret string, name string) (greeting string, err error)",
    clientCall: 'await client.rpc().secretGreeting("s3cret", "Ada")',
    run: async ({ endpoint: endpoint2 }) => {
      const greeting = await makeClient(endpoint2).rpc().secretGreeting("s3cret", "Ada");
      expect(greeting === "hello Ada", `unexpected ${greeting}`);
      return greeting;
    }
  },
  {
    id: "rpc.batch",
    contractId: "RPC",
    title: "JSON-RPC batch",
    method: "RPC",
    path: "POST /api/v1/rpc (batch)",
    detail: "\u041D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E JSON-RPC \u0432\u044B\u0437\u043E\u0432\u043E\u0432 \u0432 \u043E\u0434\u043D\u043E\u043C HTTP POST. client.batch \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0435\u0442 reqEcho/reqAdd; typed callbacks \u043F\u043E\u043B\u0443\u0447\u0430\u044E\u0442 decoded result.",
    contract: "client.batch([rpc.reqEcho(...), rpc.reqAdd(...)])",
    clientCall: "await client.batch([client.rpc().reqEcho(...), client.rpc().reqAdd(...)])",
    run: async ({ endpoint: endpoint2 }) => {
      const client = makeClient(endpoint2);
      let echo = "";
      let sum = 0;
      await client.batch([
        client.rpc().reqEcho((out, err) => {
          if (err) {
            throw err;
          }
          echo = out ?? "";
        }, "batch-ping"),
        client.rpc().reqAdd((out, err) => {
          if (err) {
            throw err;
          }
          sum = out ?? 0;
        }, 2, 3)
      ]);
      expect(echo === "batch-ping" && sum === 5, `echo=${echo} sum=${sum}`);
      return { echo, sum };
    }
  }
];

// shapes.ts
var shapeCases = [
  {
    id: "shapes.echoEntity",
    contractId: "Shapes",
    title: "JSON-RPC entity round-trip",
    method: "RPC",
    path: "shapes.echoEntity",
    detail: "\u0421\u043B\u043E\u0436\u043D\u044B\u0439 DTO \u0441 \u0430\u043B\u0438\u0430\u0441\u0430\u043C\u0438 \u043F\u043E\u043B\u0435\u0439 \u0434\u043E\u043B\u0436\u0435\u043D \u043F\u0435\u0440\u0435\u0436\u0438\u0432\u0430\u0442\u044C JSON-RPC round-trip \u0431\u0435\u0437 \u043F\u043E\u0442\u0435\u0440\u0438 \u0444\u043E\u0440\u043C\u044B. server \u0438 client-ts \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u044E\u0442 \u043E\u0434\u043D\u0443 wire-\u0441\u0445\u0435\u043C\u0443 dto.Entity.",
    contract: "EchoEntity(ctx context.Context, entity dto.Entity) (out dto.Entity, err error)",
    clientCall: "await client.shapes().echoEntity(entity)",
    run: async ({ endpoint: endpoint2 }) => {
      const body = sampleEntity();
      const result = await makeClient(endpoint2).shapes().echoEntity(body);
      expect(result.id === body.id && result.count === body.count, "entity mismatch");
      return result;
    }
  },
  {
    id: "shapes.parseFilter",
    contractId: "Shapes",
    title: "JSON-RPC aliased AttrFilter",
    method: "RPC",
    path: "shapes.parseFilter",
    detail: "\u0412 \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u0435 \u0443\u0434\u043E\u0431\u0435\u043D \u0430\u043B\u0438\u0430\u0441 dto.AttrFilter, \u0430 \u0432 \u043A\u043E\u0434\u0435 \u2014 \u0432\u043D\u0435\u0448\u043D\u0438\u0439 filters.AttrFilter. \u0413\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440\u044B \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u044E\u0442 \u043E\u0434\u043D\u0443 JSON-\u0444\u043E\u0440\u043C\u0443 \u0434\u043B\u044F params.",
    contract: "ParseFilter(ctx context.Context, filter dto.AttrFilter) (ok bool, err error)",
    clientCall: "await client.shapes().parseFilter(filter)",
    run: async ({ endpoint: endpoint2 }) => {
      const ok = await makeClient(endpoint2).shapes().parseFilter(sampleFilter());
      expect(ok === true, `expected true, got ${ok}`);
      return ok;
    }
  },
  {
    id: "shapes.parseFilterDirect",
    contractId: "Shapes",
    title: "JSON-RPC direct AttrFilter",
    method: "RPC",
    path: "shapes.parseFilterDirect",
    detail: "\u0422\u043E\u0442 \u0436\u0435 \u0432\u043D\u0435\u0448\u043D\u0438\u0439 \u0442\u0438\u043F \u043C\u043E\u0436\u043D\u043E \u0443\u043A\u0430\u0437\u0430\u0442\u044C \u043D\u0430\u043F\u0440\u044F\u043C\u0443\u044E \u0432 \u0430\u0440\u0433\u0443\u043C\u0435\u043D\u0442\u0435. \u0421\u0440\u0430\u0432\u043D\u0438\u0432\u0430\u0435\u043C \u043F\u0443\u0442\u044C \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438 \u0442\u0438\u043F\u043E\u0432 \u0441 \u0430\u043B\u0438\u0430\u0441\u043E\u043C \u2014 wire \u0434\u043E\u043B\u0436\u0435\u043D \u0441\u043E\u0432\u043F\u0430\u0441\u0442\u044C.",
    contract: "ParseFilterDirect(ctx context.Context, filter dto.AttrFilter) (ok bool, err error)",
    clientCall: "await client.shapes().parseFilterDirect(filter)",
    run: async ({ endpoint: endpoint2 }) => {
      const ok = await makeClient(endpoint2).shapes().parseFilterDirect(sampleFilter());
      expect(ok === true, `expected true, got ${ok}`);
      return ok;
    }
  },
  {
    id: "shapes.postEntity",
    contractId: "Shapes",
    title: "HTTP body with aliased DTO",
    method: "POST",
    path: "/api/v1/shapes/entity",
    detail: "\u0422\u043E\u0442 \u0436\u0435 Entity \u043D\u0443\u0436\u0435\u043D \u0438 \u043F\u043E HTTP \u0434\u043B\u044F swagger/REST-\u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432. \u042F\u0432\u043D\u044B\u0439 http-method \u0434\u0430\u0451\u0442 POST /shapes/entity \u0441 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u043D\u043E\u0439 \u0441\u0435\u0440\u0438\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u0435\u0439 \u0430\u043B\u0438\u0430\u0441\u043E\u0432.",
    contract: "// @tg http-method=POST\n// @tg http-path=/shapes/entity\nPostEntity(ctx context.Context, body dto.Entity) (result dto.Entity, err error)",
    clientCall: "await client.shapesHTTP().postEntity(entity)",
    run: async ({ endpoint: endpoint2 }) => {
      const body = sampleEntity();
      const result = await makeClient(endpoint2).shapesHTTP().postEntity(body);
      expect(result.id === body.id && result.count === body.count, "entity mismatch");
      return result;
    }
  }
];

// theme.ts
var storageKey = "tgp-theme";
function systemTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function currentTheme() {
  const stored = localStorage.getItem(storageKey);
  if (stored === "light" || stored === "dark") {
    return stored;
  }
  return systemTheme();
}
function applyTheme(mode) {
  document.documentElement.setAttribute("data-theme", mode);
  localStorage.setItem(storageKey, mode);
}
function cycleTheme() {
  const next = currentTheme() === "light" ? "dark" : "light";
  applyTheme(next);
  return next;
}
function themeLabel(mode) {
  return mode === "light" ? "\u0422\u0435\u043C\u0430: light" : "\u0422\u0435\u043C\u0430: dark";
}

// app.ts
var cases = [
  ...matrixCases,
  ...restCases,
  ...modeCases,
  ...overrideCases,
  ...hybridCases,
  ...shapeCases,
  ...rpcCases,
  ...enumCases,
  ...liveCases,
  ...mappingCases
];
var runner = createRunner();
var endpoint = window.location.origin + "/";
var busy = false;
function activeContractId() {
  const hash = decodeURIComponent(window.location.hash.replace(/^#/, ""));
  if (contracts.some((c) => c.id === hash)) {
    return hash;
  }
  return contracts[0].id;
}
function setContract(contractId) {
  if (window.location.hash !== `#${contractId}`) {
    window.location.hash = contractId;
  }
  paint();
}
function paint() {
  const activeId = activeContractId();
  const contract = contracts.find((c) => c.id === activeId) ?? contracts[0];
  renderSidebar(document.getElementById("sidebar"), contracts, cases, contract.id, runner, setContract);
  renderMain(
    document.getElementById("main"),
    contract,
    cases,
    runner,
    busy,
    async (caseId) => {
      const item = cases.find((c) => c.id === caseId);
      if (!item || busy) {
        return;
      }
      busy = true;
      paint();
      await runner.runOne(item, endpoint);
      busy = false;
      paint();
    },
    async () => {
      if (busy) {
        return;
      }
      busy = true;
      paint();
      await runner.runContract(contract.id, cases, endpoint, paint);
      busy = false;
      paint();
    }
  );
}
function boot() {
  applyTheme(currentTheme());
  const versions = document.getElementById("versions");
  if (versions) {
    versions.textContent = `API v1.0.1 \xB7 ASTg ${VersionASTg} \xB7 ${cases.length} methods`;
  }
  const themeBtn = document.getElementById("themeBtn");
  if (themeBtn) {
    themeBtn.textContent = themeLabel(currentTheme());
    themeBtn.addEventListener("click", () => {
      themeBtn.textContent = themeLabel(cycleTheme());
    });
  }
  const runAllBtn = document.getElementById("runAllBtn");
  if (runAllBtn) {
    runAllBtn.addEventListener("click", async () => {
      if (busy) {
        return;
      }
      busy = true;
      paint();
      await runner.runAll(cases, endpoint, paint);
      busy = false;
      paint();
    });
  }
  window.addEventListener("hashchange", paint);
  if (!window.location.hash) {
    window.location.hash = contracts[0].id;
  }
  paint();
}
boot();
//# sourceMappingURL=app.js.map
