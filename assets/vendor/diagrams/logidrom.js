"use strict";
var logidrom = (() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };

  // lib/tree-utils.js
  var require_tree_utils = __commonJS({
    "lib/tree-utils.js"(exports) {
      "use strict";
      var isAttrs = (v) => v !== null && typeof v === "object" && !Array.isArray(v) && !Object.prototype.hasOwnProperty.call(v, "x");
      var firstChildIdx = (tree) => isAttrs(tree[1]) ? 2 : 1;
      var getAttrs = (tree) => isAttrs(tree[1]) ? tree[1] : null;
      var isLeafCone = (tree) => Array.isArray(tree) && tree.length === firstChildIdx(tree);
      var getWidth = (node) => {
        if (!Array.isArray(node)) return 1;
        const attrs = getAttrs(node);
        return attrs && attrs.width || 1;
      };
      var widther = (w) => w === 0 ? "zeroer" : w === 1 ? "scalar" : "vector";
      var nameOf = (node) => typeof node === "string" ? node : node.name;
      var pinLabel = (op, attrs) => {
        if (op !== "pin" && op !== "pout" && op !== "pinout") return null;
        if (!attrs) return null;
        const ins = attrs.instance || "";
        const pin = attrs.pin || "";
        return ins + "." + pin;
      };
      var pinLabels = (op, attrs) => {
        if (!attrs) return { instance: "", pin: "" };
        return { instance: attrs.instance || "", pin: attrs.pin || "" };
      };
      var leafDisplay = (branch) => {
        if (!Array.isArray(branch)) return nameOf(branch);
        const attrs = getAttrs(branch);
        const name = nameOf(branch[0]);
        const pl = pinLabel(name, attrs);
        if (pl !== null) return pl;
        return name;
      };
      var outDisplay = (assignTree) => {
        const attrs = getAttrs(assignTree);
        const op = nameOf(assignTree[0]);
        const pl = pinLabel(op, attrs);
        if (pl !== null) return pl;
        const start = firstChildIdx(assignTree);
        const branch = assignTree[start];
        const visible = Array.isArray(branch) ? nameOf(branch[0]) : nameOf(branch);
        return visible || (attrs && attrs.label || "");
      };
      var outTooltip = (assignTree) => {
        const attrs = getAttrs(assignTree);
        const op = nameOf(assignTree[0]);
        const pl = pinLabel(op, attrs);
        if (pl !== null) return pl;
        if (attrs && attrs.label) return attrs.label;
        const start = firstChildIdx(assignTree);
        const branch = assignTree[start];
        return Array.isArray(branch) ? nameOf(branch[0]) : nameOf(branch);
      };
      var inlineDisplay = (assignTree) => {
        const attrs = getAttrs(assignTree);
        const op = nameOf(assignTree[0]);
        const pl = pinLabel(op, attrs);
        if (pl !== null) return pl;
        const start = firstChildIdx(assignTree);
        const nameBranch = assignTree[start];
        const node = Array.isArray(nameBranch) ? nameBranch[0] : nameBranch;
        return node && node.name || "";
      };
      var isPinOp = (op) => op === "pin" || op === "pout" || op === "pinout";
      exports.isAttrs = isAttrs;
      exports.firstChildIdx = firstChildIdx;
      exports.getAttrs = getAttrs;
      exports.isLeafCone = isLeafCone;
      exports.getWidth = getWidth;
      exports.widther = widther;
      exports.leafDisplay = leafDisplay;
      exports.outDisplay = outDisplay;
      exports.outTooltip = outTooltip;
      exports.inlineDisplay = inlineDisplay;
      exports.isPinOp = isPinOp;
      exports.pinLabel = pinLabel;
      exports.pinLabels = pinLabels;
    }
  });

  // lib/render.js
  var require_render = __commonJS({
    "lib/render.js"(exports, module) {
      "use strict";
      var { firstChildIdx } = require_tree_utils();
      function render(tree, state) {
        state.xmax = Math.max(state.xmax, state.x);
        const y = state.y;
        const start = firstChildIdx(tree);
        const ilen = tree.length;
        if (ilen === start) {
          tree[0] = { name: tree[0], x: state.x, y: state.y };
          state.y += 2;
          state.x--;
          return state;
        }
        const isAssign = tree[0] === "=" && ilen > start + 1;
        const childStart = isAssign ? start + 1 : start;
        const childYs = [];
        for (let i = childStart; i < ilen; i++) {
          const branch = tree[i];
          if (Array.isArray(branch)) {
            state = render(branch, {
              x: state.x + 1,
              y: state.y,
              xmax: state.xmax
            });
            const node = branch[0];
            if (node && typeof node === "object" && typeof node.y === "number") {
              childYs.push(node.y);
            }
          } else {
            const node = {
              name: branch,
              x: state.x + 1,
              y: state.y
            };
            tree[i] = node;
            state.xmax = Math.max(state.xmax, state.x + 1);
            childYs.push(node.y);
            state.y += 2;
          }
        }
        let gateY;
        if (childYs.length === 0) {
          gateY = y;
        } else {
          childYs.sort((a, b) => a - b);
          const mid = Math.floor(childYs.length / 2);
          if (childYs.length % 2 === 1) {
            gateY = childYs[mid];
          } else {
            gateY = Math.round((childYs[mid - 1] + childYs[mid]) / 2);
          }
        }
        tree[0] = { name: tree[0], x: state.x, y: gateY };
        if (isAssign) {
          const nameBranch = tree[start];
          if (Array.isArray(nameBranch)) {
            nameBranch[0] = { name: nameBranch[0], x: state.x, y: gateY };
          } else {
            tree[start] = { name: nameBranch, x: state.x, y: gateY };
          }
        }
        state.x--;
        return state;
      }
      module.exports = render;
    }
  });

  // node_modules/tspan/lib/parse.js
  var require_parse = __commonJS({
    "node_modules/tspan/lib/parse.js"(exports, module) {
      "use strict";
      var escapeMap = {
        "&": "&amp;",
        '"': "&quot;",
        "<": "&lt;",
        ">": "&gt;"
      };
      function xscape(val) {
        if (typeof val !== "string") {
          return val;
        }
        return val.replace(
          /([&"<>])/g,
          function(_, e) {
            return escapeMap[e];
          }
        );
      }
      var token = /<o>|<ins>|<s>|<sub>|<sup>|<b>|<i>|<tt>|<\/o>|<\/ins>|<\/s>|<\/sub>|<\/sup>|<\/b>|<\/i>|<\/tt>/;
      function update(s, cmd) {
        if (cmd.add) {
          cmd.add.split(";").forEach(function(e) {
            var arr = e.split(" ");
            s[arr[0]][arr[1]] = true;
          });
        }
        if (cmd.del) {
          cmd.del.split(";").forEach(function(e) {
            var arr = e.split(" ");
            delete s[arr[0]][arr[1]];
          });
        }
      }
      var trans = {
        "<o>": { add: "text-decoration overline" },
        "</o>": { del: "text-decoration overline" },
        "<ins>": { add: "text-decoration underline" },
        "</ins>": { del: "text-decoration underline" },
        "<s>": { add: "text-decoration line-through" },
        "</s>": { del: "text-decoration line-through" },
        "<b>": { add: "font-weight bold" },
        "</b>": { del: "font-weight bold" },
        "<i>": { add: "font-style italic" },
        "</i>": { del: "font-style italic" },
        "<sub>": { add: "baseline-shift sub;font-size .7em" },
        "</sub>": { del: "baseline-shift sub;font-size .7em" },
        "<sup>": { add: "baseline-shift super;font-size .7em" },
        "</sup>": { del: "baseline-shift super;font-size .7em" },
        "<tt>": { add: "font-family monospace" },
        "</tt>": { del: "font-family monospace" }
      };
      function dump(s) {
        return Object.keys(s).reduce(function(pre, cur) {
          var keys = Object.keys(s[cur]);
          if (keys.length > 0) {
            pre[cur] = keys.join(" ");
          }
          return pre;
        }, {});
      }
      function parse(str) {
        var state, res, i, m, a;
        if (str === void 0) {
          return [];
        }
        if (typeof str === "number") {
          return [str + ""];
        }
        if (typeof str !== "string") {
          return [str];
        }
        res = [];
        state = {
          "text-decoration": {},
          "font-weight": {},
          "font-style": {},
          "baseline-shift": {},
          "font-size": {},
          "font-family": {}
        };
        while (true) {
          i = str.search(token);
          if (i === -1) {
            res.push(["tspan", dump(state), xscape(str)]);
            return res;
          }
          if (i > 0) {
            a = str.slice(0, i);
            res.push(["tspan", dump(state), xscape(a)]);
          }
          m = str.match(token)[0];
          update(state, trans[m]);
          str = str.slice(i + m.length);
          if (str.length === 0) {
            return res;
          }
        }
      }
      module.exports = parse;
    }
  });

  // node_modules/tspan/lib/reparse.js
  var require_reparse = __commonJS({
    "node_modules/tspan/lib/reparse.js"(exports, module) {
      "use strict";
      var parse = require_parse();
      function deDash(str) {
        var m = str.match(/(\w+)-(\w)(\w+)/);
        if (m === null) {
          return str;
        }
        var newStr = m[1] + m[2].toUpperCase() + m[3];
        return newStr;
      }
      function reparse(React) {
        var $ = React.createElement;
        function reTspan(e, i) {
          var tag = e[0];
          var attr = e[1];
          var newAttr = Object.keys(attr).reduce(function(res, key) {
            var newKey = deDash(key);
            res[newKey] = attr[key];
            return res;
          }, {});
          var body = e[2];
          newAttr.key = i;
          return $(tag, newAttr, body);
        }
        return function(str) {
          return parse(str).map(reTspan);
        };
      }
      module.exports = reparse;
    }
  });

  // node_modules/tspan/lib/index.js
  var require_lib = __commonJS({
    "node_modules/tspan/lib/index.js"(exports) {
      "use strict";
      var parse = require_parse();
      var reparse = require_reparse();
      exports.parse = parse;
      exports.reparse = reparse;
    }
  });

  // lib/font-metrics.js
  var require_font_metrics = __commonJS({
    "lib/font-metrics.js"(exports) {
      "use strict";
      var CHAR_WIDTH_PX = 7.23;
      var getLabelWidth = (s, fontWidth) => {
        const charWidth = fontWidth !== void 0 ? fontWidth : CHAR_WIDTH_PX;
        return Math.ceil((String(s).length + 0.3) * charWidth / 8) * 8;
      };
      exports.CHAR_WIDTH_PX = CHAR_WIDTH_PX;
      exports.getLabelWidth = getLabelWidth;
    }
  });

  // lib/draw_body.js
  var require_draw_body = __commonJS({
    "lib/draw_body.js"(exports, module) {
      "use strict";
      var tspan = require_lib();
      var { getLabelWidth } = require_font_metrics();
      var circle = [
        "m",
        -6,
        -0,
        "a",
        3,
        3,
        0,
        1,
        1,
        6,
        0,
        "a",
        3,
        3,
        0,
        1,
        1,
        -6,
        0
      ];
      var buf1 = ["m", -12, -6, 12, 6, -12, 6, "z"];
      var and1 = [
        // reduction AND with 1 input
        "m",
        -16,
        -6,
        "h",
        6,
        "a",
        6,
        6,
        0,
        1,
        1,
        0,
        12,
        "h",
        -6,
        "z",
        "m",
        12,
        6,
        "h",
        4
      ];
      var or1 = [
        // reduction OR with 1 input
        "m",
        -17,
        6,
        "a",
        12,
        12,
        0,
        0,
        0,
        0,
        -12,
        "a",
        12,
        12,
        0,
        0,
        1,
        13,
        6,
        "a",
        12,
        12,
        0,
        0,
        1,
        -13,
        6,
        "z",
        "m",
        13,
        -6,
        "h",
        4
      ];
      var xor1 = [
        // reduction XOR with 1 input
        "m",
        -12,
        6,
        "a",
        12,
        12,
        0,
        0,
        0,
        0,
        -12,
        "a",
        12,
        12,
        0,
        0,
        1,
        9,
        6,
        "a",
        12,
        12,
        0,
        0,
        1,
        -9,
        6,
        "z",
        "m",
        -4,
        0,
        "a",
        12,
        12,
        0,
        0,
        0,
        2,
        -6,
        // second left
        "m",
        0,
        0,
        "a",
        12,
        12,
        0,
        0,
        0,
        -2,
        -6,
        "m",
        13,
        6,
        "h",
        3
      ];
      var and2 = [
        // AND gate with >1 inputs
        "m",
        -16,
        -12,
        "h",
        4,
        "a",
        12,
        12,
        0,
        1,
        1,
        0,
        24,
        "h",
        -4,
        "z"
      ];
      var or2 = [
        // OR gate with >1 inputs
        "m",
        -16,
        12,
        "a",
        28,
        28,
        0,
        0,
        0,
        0,
        -24,
        // left
        "a",
        18,
        18,
        0,
        0,
        1,
        16,
        12,
        // top
        "a",
        18,
        18,
        0,
        0,
        1,
        -16,
        12,
        // bottom
        "z"
      ];
      var xor2 = [
        // XOR gate with >1 inputs
        "m",
        -12,
        12,
        "a",
        28,
        28,
        0,
        0,
        0,
        0,
        -24,
        // left
        "a",
        18,
        18,
        0,
        0,
        1,
        12,
        12,
        // top
        "a",
        18,
        18,
        0,
        0,
        1,
        -12,
        12,
        // bottom
        "z",
        "m",
        -4,
        0,
        "a",
        28,
        28,
        0,
        0,
        0,
        3,
        -12,
        // second left
        "m",
        0,
        0,
        "a",
        28,
        28,
        0,
        0,
        0,
        -3,
        -12
      ];
      var circle2 = [
        "m",
        -10,
        -10,
        "a",
        10,
        10,
        0,
        1,
        1,
        0,
        20,
        "a",
        10,
        10,
        0,
        1,
        1,
        0,
        -20
      ];
      var gates = {
        "buf1": { w: 12, d: buf1 },
        "~": { w: 18, d: [...circle, ...buf1] },
        "&": { w: 16, d: and2 },
        "~&": { w: 22, d: [...circle, ...and2] },
        "&1": { w: 16, d: and1 },
        "~&1": { w: 22, d: [...circle, ...and1] },
        "|": { w: 16, d: or2 },
        "~|": { w: 22, d: [...circle, ...or2] },
        "|1": { w: 16, d: or1 },
        "~|1": { w: 22, d: [...circle, ...or1] },
        "^": { w: 16, d: xor2 },
        "~^": { w: 22, d: [...circle, ...xor2] },
        "^1": { w: 16, d: xor1 },
        "~^1": { w: 22, d: [...circle, ...xor1] },
        "+": { w: 16, d: ["m", -10, 5, 0, -10, "m", -5, 5, 10, 0, "m", 5, 0, ...circle2] },
        "*": { w: 16, d: ["m", -6, 4, -8, -8, "m", 0, 8, 8, -8, "m", 6, 4, ...circle2] },
        "-": { w: 16, d: ["m", -5, 0, -10, 0, "m", 15, 0, ...circle2] },
        "/": { w: 16, d: ["m", -6, -4, -8, 8, "m", 14, -4, ...circle2] },
        "%": { w: 16, d: [
          "m",
          -6,
          -4,
          -8,
          8,
          "m",
          1,
          -5,
          "a",
          2,
          2,
          0,
          1,
          1,
          0,
          -4,
          "a",
          2,
          2,
          0,
          1,
          1,
          0,
          4,
          // top left
          "m",
          6,
          2,
          "a",
          2,
          2,
          0,
          1,
          1,
          0,
          4,
          "a",
          2,
          2,
          0,
          1,
          1,
          0,
          -4,
          // bottom right
          "m",
          7,
          -1,
          ...circle2
        ] }
      };
      var aliasGates = {
        add: "+",
        mul: "*",
        sub: "-",
        and: "&",
        or: "|",
        xor: "^",
        andr: "&",
        orr: "|",
        xorr: "^",
        input: "buf1"
      };
      Object.keys(aliasGates).reduce((res, key) => {
        res[key] = gates[aliasGates[key]];
        return res;
      }, gates);
      var gater1 = {
        is: (type) => gates[type] !== void 0,
        render: (type) => ["path", { w: gates[type].w, h: 16, class: "gate", d: gates[type].d }]
      };
      var iec = {
        eq: "==",
        ne: "!=",
        slt: "<",
        sle: "<=",
        sgt: ">",
        sge: ">=",
        ult: "<",
        ule: "<=",
        ugt: ">",
        uge: ">=",
        BUF: 1,
        INV: 1,
        AND: "&",
        NAND: "&",
        OR: "\u22651",
        NOR: "\u22651",
        XOR: "=1",
        XNOR: "=1",
        box: "",
        CONCAT: "}",
        case: "C",
        casez: "Z",
        casex: "X"
      };
      var circled = { INV: 1, NAND: 1, NOR: 1, XNOR: 1 };
      var gater2 = {
        is: (type) => iec[type] !== void 0,
        render: (type, ymin, ymax) => {
          if (ymin === ymax) {
            ymin = -4;
            ymax = 4;
          }
          return [
            "g",
            { w: 16, h: ymax - ymin + 6 },
            ["path", {
              class: "gate",
              d: ["m", -16, ymin - 3, 16, 0, 0, ymax - ymin + 6, -16, 0, "z", ...circled[type] ? circle : []]
            }],
            ["text", { x: -14, y: 4, class: "wirename" }, ...tspan.parse(iec[type])]
          ];
        }
      };
      var isSlice = (type) => typeof type === "string" && type[0] === "[";
      function drawBody(type, ymin, ymax, fontWidth, attrs) {
        if (gater1.is(type)) {
          return gater1.render(type);
        }
        if (gater2.is(type)) {
          return gater2.render(type, ymin, ymax);
        }
        if (isSlice(type)) {
          const bodyW2 = getLabelWidth(type, fontWidth) + 8;
          return [
            "text",
            { w: bodyW2, h: 16, x: -bodyW2 / 2, y: 4, class: "slicelabel" },
            ...tspan.parse(type)
          ];
        }
        if (type === "MUX") {
          return [
            "g",
            { w: 12, h: 40, o: -8 },
            ["path", { class: "gate", d: [
              "m",
              -12,
              -24,
              12,
              6,
              0,
              20,
              -12,
              6,
              "z",
              "m",
              0,
              40,
              7,
              0,
              "m",
              0,
              0,
              0,
              -11
            ] }],
            ["text", { x: -7, y: -12, class: "bodylabel" }, "0"],
            ["text", { x: -7, y: 2, class: "bodylabel" }, "1"]
          ];
        }
        {
          const m = type.match(/^ff(?<negedge>n)?(?<enable>e)?((?<syncReset>[cp])?(?<syncResetPolarity>n)?)?(?<asyncReset>[rs])?((?<asyncResetPolarity>n)?)?$/);
          if (m) {
            const { negedge, enable, syncReset, syncResetPolarity, asyncReset, asyncResetPolarity } = m.groups;
            const hasNegedge = negedge === "n";
            const hasEnable = enable === "e";
            const hasSyncReset = syncReset !== void 0;
            const hasSyncSet = syncReset === "p";
            const hasSyncResetPolarity = syncResetPolarity === "n";
            const hasAsyncReset = asyncReset !== void 0;
            const hasAsyncSet = asyncReset === "s";
            const hasAsyncResetPolarity = asyncResetPolarity === "n";
            let h = 32;
            if (hasEnable) h += 16;
            if (hasSyncReset) h += 16;
            if (hasSyncSet) h += 16;
            if (hasAsyncReset) h += 16;
            if (hasAsyncSet) h += 16;
            let o = -(h / 2 - 8);
            return [
              "g",
              { w: 32, h, o },
              ["path", { class: "dff", d: [
                "m",
                -32,
                o - 7,
                "h",
                32,
                "v",
                30 + (hasEnable ? 16 : 0) + (hasSyncReset ? 16 : 0) + (hasSyncSet ? 16 : 0),
                "h",
                -32,
                "z",
                "m",
                0,
                19,
                6,
                4,
                -6,
                4,
                // wedge '>'
                ...hasNegedge ? ["m", 0, -4, "a", 3, 3, 0, 1, 1, -6, 0, "a", 3, 3, 0, 1, 1, 6, 0, "z", "m", 0, 4] : [],
                // negedge clock bubble
                ...hasEnable ? ["m", 0, 16] : [],
                // extra offset for enable
                ...hasSyncReset ? [
                  "m",
                  0,
                  16,
                  ...hasSyncResetPolarity ? ["m", 0, -4, "a", 3, 3, 0, 1, 1, -6, 0, "a", 3, 3, 0, 1, 1, 6, 0, "z", "m", 0, 4] : []
                ] : [],
                // extra offset for sync reset
                ...hasAsyncReset ? [
                  // async reset/set wire extension
                  "m",
                  0,
                  12 + (hasSyncSet ? 16 : 0),
                  "h",
                  16,
                  "m",
                  0,
                  0,
                  "v",
                  ...hasAsyncResetPolarity ? [-3, "m", -16, -9] : [-9, "m", -16, -1]
                ] : [],
                ...hasAsyncResetPolarity ? ["m", 16, 3, "a", 3, 3, 0, 1, 1, 0, 6, "a", 3, 3, 0, 1, 1, 0, -6, "z"] : []
                // low-active async reset/set bubble
              ] }],
              // FF label
              ["text", { x: -16, y: o + 4, class: "bodylabel" }, "DFF"],
              // enable label
              ...hasEnable ? [["text", { x: -28, y: o + 36, class: "bodylabel" }, "E"]] : [],
              // sync reset label
              ...hasSyncReset ? [[
                "text",
                { x: -28, y: o + 36 + (hasEnable ? 16 : 0), class: "bodylabel" },
                hasSyncResetPolarity ? ["tspan", { "text-decoration": "overline" }, hasSyncSet ? "P" : "C"] : hasSyncSet ? "P" : "C"
              ]] : [],
              // sync preset value label
              ...hasSyncSet ? [["text", { x: -28, y: o + 36 + (hasEnable ? 16 : 0) + 16, class: "bodylabel" }, "V"]] : [],
              // async reset label
              ...hasAsyncReset ? [[
                "text",
                { x: -16, y: o + 16 + 5 + (hasEnable ? 16 : 0) + (hasSyncReset ? 16 : 0) + (hasSyncSet ? 16 : 0), class: "bodylabel" },
                hasAsyncResetPolarity ? ["tspan", { "text-decoration": "overline" }, hasAsyncSet ? "S" : "R"] : hasAsyncSet ? "S" : "R"
              ]] : [],
              // async set value label
              ...hasAsyncSet ? [["text", { x: -16, y: o + 36 + 16 + (hasEnable ? 16 : 0) + (hasSyncReset ? 16 : 0) + (hasSyncSet ? 16 : 0), class: "bodylabel" }, "INI"]] : []
            ];
          }
        }
        const label = attrs && attrs.imm ? type + " " + attrs.imm : type;
        const bodyW = getLabelWidth(label, fontWidth);
        return [
          "g",
          { w: bodyW, h: 16 },
          ["rect", { class: "gate", x: -bodyW, y: -8, width: bodyW, height: 16 }],
          ["text", { x: -bodyW / 2, y: 4, class: "bodylabel" }, ...tspan.parse(label)]
        ];
      }
      module.exports = drawBody;
      module.exports.isShape = (type) => gater1.is(type);
    }
  });

  // lib/draw_gate.js
  var require_draw_gate = __commonJS({
    "lib/draw_gate.js"(exports, module) {
      "use strict";
      var tspan = require_lib();
      var drawBody = require_draw_body();
      var { widther } = require_tree_utils();
      var INPUT_SPACING = 16;
      var SHAPE_BODY_HALF_H = 10;
      function drawGate(spec, attrs) {
        const nInputs = spec.length - 2;
        const [gateX, gateY] = spec[1];
        const ret = ["g"];
        const isShapeGate = drawBody.isShape(spec[0]);
        const targetYs = Array.from({ length: nInputs }, () => 0);
        if (nInputs) {
          if (isShapeGate && nInputs > 2) {
            for (let i = 0; i < nInputs; i++) {
              targetYs[i] = spec[2 + i][1];
            }
          } else {
            const baseYs = [];
            for (let r = 0; r < nInputs; r++) {
              baseYs.push(gateY + (r - (nInputs - 1) / 2) * INPUT_SPACING);
            }
            const order = [];
            for (let i = 0; i < nInputs; i++) order.push(i);
            order.sort((a, b) => {
              const ca = spec[2 + a][1];
              const cb = spec[2 + b][1];
              return ca - cb;
            });
            for (let rank = 0; rank < nInputs; rank++) {
              const idx = order[rank];
              targetYs[idx] = baseYs[rank];
            }
          }
        }
        const ymin = nInputs ? Math.min.apply(null, targetYs) : gateY;
        const ymax = nInputs ? Math.max.apply(null, targetYs) : gateY;
        const body = drawBody(spec[0], ymin - gateY, ymax - gateY, void 0, attrs);
        const bodyHalfL = body[1].w || 0;
        if (nInputs <= 2 || isShapeGate) {
          for (let i = 0; i < nInputs; i++) {
            const [cx, cy, cw] = spec[2 + i];
            const ty = targetYs[i];
            const runLen = gateX - cx - bodyHalfL;
            let d;
            if (cy === ty) {
              d = "M" + cx + "," + cy + " h" + runLen;
            } else {
              const half = runLen / 2;
              d = "M" + cx + "," + cy + " h" + half + " v" + (ty - cy) + " h" + half;
            }
            const path = ["path", { d, class: ["wire", widther(cw)] }];
            if (cw > 1) path.push(["title", cw + " bits"]);
            ret.push(path);
          }
        } else {
          const inputs = [];
          for (let i2 = 0; i2 < nInputs; i2++) {
            const [cx, cy, cw] = spec[2 + i2];
            const ty = targetYs[i2];
            inputs.push({ cx, cy, cw, ty });
          }
          const backBaseX = gateX - bodyHalfL;
          let i = 0;
          for (; i < nInputs; i++) {
            const inp = inputs[i];
            const d = ["M", inp.cx, inp.cy];
            const deltaY = inp.ty - inp.cy;
            if (deltaY < 0) break;
            if (deltaY === 0) {
              d.push("H", backBaseX);
            } else {
              const x = backBaseX - (i + 1) * 8;
              d.push("H", x, "V", inp.ty, "H", backBaseX);
            }
            const path = ["path", { d, class: ["wire", widther(inp.cw)] }];
            if (inp.cw > 1) path.push(["title", inp.cw + " bits"]);
            ret.push(path);
          }
          for (let j = nInputs - 1; j >= i; j--) {
            const inp = inputs[j];
            const d = ["M", inp.cx, inp.cy];
            const channelIdx = nInputs - 1 - j;
            const x = backBaseX - (channelIdx + 1) * 8;
            d.push("H", x, "V", inp.ty, "H", backBaseX);
            const path = ["path", { d, class: ["wire", widther(inp.cw)] }];
            if (inp.cw > 1) path.push(["title", inp.cw + " bits"]);
            ret.push(path);
          }
        }
        if (nInputs > 2 && isShapeGate) {
          let bodyHalfH = SHAPE_BODY_HALF_H;
          if (Array.isArray(body) && body.length > 1 && body[1] && typeof body[1] === "object" && !Array.isArray(body[1])) {
            if (typeof body[1].h === "number") {
              bodyHalfH = Math.round(body[1].h / 2);
            }
          }
          bodyHalfH = Math.round(bodyHalfH / 8) * 8;
          const bodyTop = gateY - bodyHalfH - 4;
          const bodyBottom = gateY + bodyHalfH + 4;
          const backX = gateX - bodyHalfL;
          let topY = Infinity;
          let bottomY = -Infinity;
          for (let i = 0; i < nInputs; i++) {
            const ty = targetYs[i];
            if (ty < bodyTop && ty < topY) topY = ty;
            if (ty > bodyBottom && ty > bottomY) bottomY = ty;
          }
          const parts = [];
          if (topY < Infinity) {
            parts.push("M" + backX + "," + topY + " V" + bodyTop);
          }
          if (bottomY > -Infinity) {
            parts.push("M" + backX + "," + bodyBottom + " V" + bottomY);
          }
          if (parts.length) {
            ret.push(["path", { class: "gate", d: parts.join(" ") }]);
          }
        }
        ret.push([
          "g",
          { transform: "translate(" + gateX + "," + gateY + ")" },
          ["title", ...tspan.parse(spec[0])],
          body
        ]);
        return ret;
      }
      module.exports = drawGate;
    }
  });

  // lib/draw_boxes.js
  var require_draw_boxes = __commonJS({
    "lib/draw_boxes.js"(exports, module) {
      "use strict";
      var tspan = require_lib();
      var drawGate = require_draw_gate();
      var drawBody = require_draw_body();
      var { getLabelWidth, CHAR_WIDTH_PX } = require_font_metrics();
      var { firstChildIdx, getAttrs, getWidth, widther, leafDisplay, outDisplay, outTooltip, inlineDisplay, isPinOp, pinLabel, pinLabels } = require_tree_utils();
      var LEAF_PAD_X = 4;
      var LEAF_HALF_H = 8;
      var INLINE_MIN_BOX_W = 32;
      var OUT_MIN_BOX_W = 32;
      var MIN_PASSTHRU_PX = 48;
      var textWidth = (s, fontWidth) => Math.ceil(String(s || "").length * (fontWidth || CHAR_WIDTH_PX));
      function portBoxWidth(gwInst, gwPin) {
        return gwInst + gwPin + 24;
      }
      function dirInBoxWidth(gw) {
        return gw + 14;
      }
      function dirOutBoxWidth(gw) {
        return gw + 16;
      }
      function pinPortPathD(gwPin) {
        return [
          "m",
          -gwPin - 14,
          -8,
          "l",
          6,
          8,
          "l",
          -6,
          8,
          "h",
          gwPin + 14,
          "v",
          -16,
          "z"
        ];
      }
      function pinBindPathD(gwInst, gwPin) {
        return [
          "m",
          -gwPin - 16,
          -8,
          "l",
          6,
          8,
          "l",
          -6,
          8,
          "h",
          -gwInst,
          "a",
          8,
          8,
          0,
          1,
          1,
          0,
          -16,
          "z"
        ];
      }
      function poutBindPathD(gwInst) {
        return [
          "m",
          -gwInst - 14,
          -8,
          "l",
          6,
          8,
          "l",
          -6,
          8,
          "h",
          gwInst + 6,
          "a",
          8,
          8,
          0,
          1,
          0,
          0,
          -16,
          "z"
        ];
      }
      function poutPortPathD(gwInst, gwPin) {
        return [
          "m",
          -gwInst - 16,
          -8,
          "l",
          6,
          8,
          "l",
          -6,
          8,
          "h",
          -gwPin - 8,
          "v",
          -16,
          "z"
        ];
      }
      function dirInPathD(gw) {
        return [
          "m",
          -gw - 14,
          -8,
          "l",
          6,
          8,
          "l",
          -6,
          8,
          "h",
          gw + 14,
          "v",
          -16,
          "z"
        ];
      }
      function dirOutPathD(gw) {
        return [
          "m",
          -6,
          8,
          "l",
          6,
          -8,
          "l",
          -6,
          -8,
          "h",
          -gw - 10,
          "v",
          16,
          "z"
        ];
      }
      function applyNavAttrs(groupAttrs, attrs) {
        if (!attrs) return;
        if (attrs.nodeId || attrs.siteKey) {
          groupAttrs.class = (groupAttrs.class ? groupAttrs.class + " " : "") + "rtl-node";
          if (attrs.nodeId) groupAttrs["data-node-id"] = attrs.nodeId;
          if (attrs.siteKey) groupAttrs["data-site-key"] = attrs.siteKey;
          if (attrs.module) groupAttrs["data-module"] = attrs.module;
          if (attrs.name) groupAttrs["data-name"] = attrs.name;
          if (attrs.loc) groupAttrs["data-loc"] = attrs.loc;
        }
      }
      function drawPortBox(tree, fx, fy, fontWidth) {
        const op = tree[0].name;
        const attrs = getAttrs(tree) || {};
        const labels = pinLabels(op, attrs);
        const gwInst = textWidth(labels.instance, fontWidth);
        const gwPin = textWidth(labels.pin, fontWidth);
        const tooltip = pinLabel(op, attrs) || "";
        const isPout = op === "pout";
        const portD = isPout ? poutPortPathD(gwInst, gwPin) : pinPortPathD(gwPin);
        const bindD = isPout ? poutBindPathD(gwInst) : pinBindPathD(gwInst, gwPin);
        let xLabelInst, xLabelPin;
        if (isPout) {
          xLabelInst = -Math.round((gwInst + 10) / 2);
          xLabelPin = -Math.round((2 * gwInst + gwPin + 40) / 2);
        } else {
          xLabelPin = -Math.round((gwPin + 10) / 2);
          xLabelInst = -Math.round((2 * gwPin + gwInst + 32) / 2);
        }
        const groupAttrs = { transform: "translate(" + fx + "," + fy + ")" };
        applyNavAttrs(groupAttrs, attrs);
        return [
          "g",
          groupAttrs,
          ["title", ...tspan.parse(tooltip)],
          ["path", { class: "port", d: portD }],
          ["path", { class: "bind", d: bindD }],
          ["text", { x: xLabelInst, y: 4, class: "bodylabel" }, ...tspan.parse(labels.instance)],
          ["text", { x: xLabelPin, y: 4, class: "bodylabel" }, ...tspan.parse(labels.pin)]
        ];
      }
      function drawDirInBox(label, attrs, fx, fy, fontWidth) {
        const gw = textWidth(label, fontWidth);
        const d = dirInPathD(gw);
        const xLabel = -Math.round((gw + 10) / 2);
        const groupAttrs = { transform: "translate(" + fx + "," + fy + ")" };
        applyNavAttrs(groupAttrs, attrs);
        return [
          "g",
          groupAttrs,
          ["title", ...tspan.parse(label)],
          ["path", { class: "port", d }],
          ["text", { x: xLabel, y: 4, class: "bodylabel" }, ...tspan.parse(label)]
        ];
      }
      function drawDirOutBox(label, attrs, fx, fy, fontWidth) {
        const gw = textWidth(label, fontWidth);
        const d = dirOutPathD(gw);
        const xLabel = -Math.round((gw + 20) / 2);
        const groupAttrs = { transform: "translate(" + fx + "," + fy + ")" };
        applyNavAttrs(groupAttrs, attrs);
        return [
          "g",
          groupAttrs,
          ["title", ...tspan.parse(label)],
          ["path", { class: "port", d }],
          ["text", { x: xLabel, y: 4, class: "bodylabel" }, ...tspan.parse(label)]
        ];
      }
      function leafNodeOf(branch) {
        return Array.isArray(branch) ? branch[0] : branch;
      }
      function drawLeaf(branch, fontWidth) {
        const node = leafNodeOf(branch);
        const displayName = leafDisplay(branch);
        const fx = node.fx;
        const fy = node.fy;
        const attrs = getAttrs(branch) || {};
        if (Array.isArray(branch) && isPinOp(node.name)) {
          return drawPortBox(branch, fx, fy, fontWidth);
        }
        if (attrs.dir === "in") {
          return drawDirInBox(displayName, attrs, fx, fy, fontWidth);
        }
        const boxW = getLabelWidth(displayName, fontWidth) + 2 * LEAF_PAD_X;
        const groupAttrs = { transform: "translate(" + fx + "," + fy + ")" };
        if (attrs.nodeId || attrs.siteKey) {
          groupAttrs.class = "rtl-node";
          if (attrs.nodeId) groupAttrs["data-node-id"] = attrs.nodeId;
          if (attrs.siteKey) groupAttrs["data-site-key"] = attrs.siteKey;
          if (attrs.module) groupAttrs["data-module"] = attrs.module;
          if (attrs.name) groupAttrs["data-name"] = attrs.name;
          if (attrs.loc) groupAttrs["data-loc"] = attrs.loc;
        }
        return [
          "g",
          groupAttrs,
          ["title", ...tspan.parse(node.name)],
          ["rect", {
            class: "siglabel",
            x: -boxW,
            y: -LEAF_HALF_H,
            width: boxW,
            height: 2 * LEAF_HALF_H
          }],
          ["text", { x: -LEAF_PAD_X, y: 4, class: "pinname" }, ...tspan.parse(displayName)]
        ];
      }
      function outBoxWidth(displayName, fontWidth) {
        return Math.max(getLabelWidth(displayName, fontWidth) + 2 * LEAF_PAD_X, OUT_MIN_BOX_W);
      }
      function drawOutLabel(tree, fx, fy, fontWidth) {
        const displayName = outDisplay(tree);
        const tooltip = outTooltip(tree);
        const boxW = outBoxWidth(displayName, fontWidth);
        const attrs = getAttrs(tree) || {};
        const groupAttrs = { transform: "translate(" + fx + "," + fy + ")" };
        if (attrs.nodeId) {
          groupAttrs.class = "rtl-node";
          groupAttrs["data-node-id"] = attrs.nodeId;
          if (attrs.module) groupAttrs["data-module"] = attrs.module;
          if (attrs.name) groupAttrs["data-name"] = attrs.name;
          if (attrs.loc) groupAttrs["data-loc"] = attrs.loc;
        }
        const group = [
          "g",
          groupAttrs,
          ["title", ...tspan.parse(tooltip)],
          ["rect", {
            class: "siglabel",
            x: 0,
            y: -LEAF_HALF_H,
            width: boxW,
            height: 2 * LEAF_HALF_H
          }]
        ];
        if (displayName) {
          group.push(["text", { x: LEAF_PAD_X, y: 4, class: "wirename" }, ...tspan.parse(displayName)]);
        }
        return group;
      }
      function inlineBoxWidth(visibleName, fontWidth) {
        if (!visibleName) return 16;
        return Math.max(getLabelWidth(visibleName, fontWidth) + 2 * LEAF_PAD_X, INLINE_MIN_BOX_W);
      }
      function drawInlineBox(tree, fx, fy, fontWidth) {
        const attrs = getAttrs(tree) || {};
        const start = firstChildIdx(tree);
        const nameBranch = tree[start];
        const node = leafNodeOf(nameBranch);
        const visibleName = node && node.name || "";
        const displayName = inlineDisplay(tree);
        const tooltip = attrs.label || visibleName;
        const boxW = inlineBoxWidth(displayName, fontWidth);
        const groupAttrs = { transform: "translate(" + fx + "," + fy + ")" };
        if (attrs.nodeId) {
          groupAttrs.class = "rtl-node";
          groupAttrs["data-node-id"] = attrs.nodeId;
          if (attrs.module) groupAttrs["data-module"] = attrs.module;
          if (attrs.name) groupAttrs["data-name"] = attrs.name;
          if (attrs.loc) groupAttrs["data-loc"] = attrs.loc;
        }
        const group = [
          "g",
          groupAttrs,
          ["title", ...tspan.parse(tooltip)],
          ["rect", {
            class: "siglabel",
            x: -boxW,
            y: -LEAF_HALF_H,
            width: boxW,
            height: 2 * LEAF_HALF_H
          }]
        ];
        if (displayName) {
          group.push(["text", { x: -boxW / 2, y: 4, class: "bodylabel" }, ...tspan.parse(displayName)]);
        }
        return group;
      }
      function shiftFxSubtree(branch, delta) {
        if (!branch) return;
        if (Array.isArray(branch)) {
          const node = leafNodeOf(branch);
          if (node && typeof node.fx === "number") node.fx -= delta;
          const start = firstChildIdx(branch);
          const ilen = branch.length;
          for (let i = start; i < ilen; i++) {
            shiftFxSubtree(branch[i], delta);
          }
        } else if (typeof branch === "object") {
          if (typeof branch.fx === "number") branch.fx -= delta;
        }
      }
      function childSpec(branch, fontWidth) {
        if (Array.isArray(branch) && branch[0]) {
          const op = branch[0].name;
          const start = firstChildIdx(branch);
          const isEq = op === "=" && branch.length > start + 1;
          const isPin = isPinOp(op) && branch.length > start;
          if (isEq || isPin) {
            const exprBranch = isPin ? branch[start] : branch[start + 1];
            const [, exprFy] = childSpec(exprBranch, fontWidth);
            const node2 = leafNodeOf(branch);
            return [node2.fx, exprFy, getWidth(branch)];
          }
        }
        const node = leafNodeOf(branch);
        let fx = node.fx;
        let fy = node.fy;
        if (node && typeof node.name === "string") {
          const body = drawBody(node.name, 0, 0, fontWidth);
          const o = body[1].o;
          fy += o || 0;
        }
        return [fx, fy, getWidth(branch)];
      }
      function drawAssign(tree, xmax, start, isRoot, fontWidth) {
        const op = tree[0].name;
        const pinOp = isPinOp(op);
        const attrs = getAttrs(tree) || {};
        const dir = attrs.dir;
        const gateFx = tree[0].fx;
        const nameBranch = pinOp ? null : tree[start];
        const exprBranch = pinOp ? tree[start] : tree[start + 1];
        let [exprFx, exprFy] = childSpec(exprBranch, fontWidth);
        const exprW = getWidth(exprBranch);
        let boxW = 0;
        let shapeKind;
        if (pinOp) {
          const labels = pinLabels(op, attrs);
          boxW = portBoxWidth(
            textWidth(labels.instance, fontWidth),
            textWidth(labels.pin, fontWidth)
          );
          shapeKind = "port";
        } else if (dir === "out") {
          boxW = dirOutBoxWidth(textWidth(outDisplay(tree), fontWidth));
          shapeKind = "dir-out";
        } else if (dir === "in") {
          boxW = dirInBoxWidth(textWidth(outDisplay(tree), fontWidth));
          shapeKind = "dir-in";
        } else if (!isRoot) {
          const node = leafNodeOf(nameBranch);
          const visibleName = node && node.name || "";
          boxW = inlineBoxWidth(visibleName, fontWidth);
          shapeKind = "inline";
        } else {
          shapeKind = "out";
        }
        if (!isRoot && boxW > 0) {
          const gap = gateFx - exprFx;
          const need = boxW + MIN_PASSTHRU_PX - gap;
          if (need > 0) {
            shiftFxSubtree(exprBranch, need);
            [exprFx, exprFy] = childSpec(exprBranch, fontWidth);
          }
        }
        const ret = ["g"];
        const shapeFy = exprFy;
        const passthruEndX = isRoot ? gateFx : gateFx - boxW;
        let passthruD;
        if (exprFy === shapeFy) {
          passthruD = "M" + exprFx + "," + exprFy + " H" + passthruEndX;
        } else {
          const half = (passthruEndX - exprFx) / 2;
          passthruD = "M" + exprFx + "," + exprFy + " h" + half + " v" + (shapeFy - exprFy) + " h" + half;
        }
        const passthru = ["path", {
          d: passthruD,
          class: ["wire", widther(exprW)]
        }];
        if (exprW > 1) passthru.push(["title", exprW + " bits"]);
        ret.push(passthru);
        ret.push(drawBoxes(exprBranch, xmax, false, fontWidth));
        const shapeAnchorX = isRoot ? gateFx + boxW : gateFx;
        ret.push(drawShape(shapeKind, tree, attrs, shapeAnchorX, gateFx, shapeFy, fontWidth));
        return ret;
      }
      function drawShape(shapeKind, tree, attrs, shapeAnchorX, gateFx, shapeFy, fontWidth) {
        switch (shapeKind) {
          case "port":
            return drawPortBox(tree, shapeAnchorX, shapeFy, fontWidth);
          case "dir-out":
            return drawDirOutBox(outDisplay(tree), attrs, shapeAnchorX, shapeFy, fontWidth);
          case "dir-in":
            return drawDirInBox(outDisplay(tree), attrs, shapeAnchorX, shapeFy, fontWidth);
          case "inline":
            return drawInlineBox(tree, gateFx, shapeFy, fontWidth);
          default:
            return drawOutLabel(tree, gateFx, shapeFy, fontWidth);
        }
      }
      var drawBoxesCallCount = 0;
      var MAX_DRAWBOXES_CALLS = 1e6;
      function resetDrawBoxesCallCount() {
        drawBoxesCallCount = 0;
      }
      function drawBoxes(tree, xmax, isRoot, fontWidth) {
        drawBoxesCallCount++;
        if (drawBoxesCallCount > MAX_DRAWBOXES_CALLS) {
          if (typeof console !== "undefined" && console.error) {
            console.error("drawBoxes exceeded " + MAX_DRAWBOXES_CALLS + " calls - possible infinite loop");
          }
          throw new Error("drawBoxes exceeded " + MAX_DRAWBOXES_CALLS + " calls");
        }
        if (Array.isArray(tree)) {
          const start = firstChildIdx(tree);
          const ilen = tree.length;
          if (ilen === start) {
            return ["g", drawLeaf(tree, fontWidth)];
          }
          if (tree[0].name === "=" && ilen > start + 1) {
            return drawAssign(tree, xmax, start, isRoot, fontWidth);
          }
          if (isPinOp(tree[0].name) && ilen > start) {
            return drawAssign(tree, xmax, start, isRoot, fontWidth);
          }
          const spec = [];
          spec.push(tree[0].name);
          spec.push([tree[0].fx, tree[0].fy, getWidth(tree)]);
          for (let i = start; i < ilen; i++) {
            spec.push(childSpec(tree[i], fontWidth));
          }
          const ret = ["g", drawGate(spec, getAttrs(tree))];
          for (let i = start; i < ilen; i++) {
            ret.push(drawBoxes(tree[i], xmax, false, fontWidth));
          }
          return ret;
        }
        return ["g", drawLeaf(tree, fontWidth)];
      }
      module.exports = drawBoxes;
      module.exports.resetCallCount = resetDrawBoxesCallCount;
      module.exports.portBoxWidth = portBoxWidth;
      module.exports.dirInBoxWidth = dirInBoxWidth;
      module.exports.dirOutBoxWidth = dirOutBoxWidth;
      module.exports.textWidth = textWidth;
    }
  });

  // lib/insert-svg-template-assign.js
  var require_insert_svg_template_assign = __commonJS({
    "lib/insert-svg-template-assign.js"(exports, module) {
      "use strict";
      function insertSVGTemplateAssign() {
        return ["style", ".pinname {font-size:12px; font-style:normal; font-variant:normal; font-weight:500; font-stretch:normal; text-align:center; text-anchor:end; font-family:monospace} .wirename {font-size:12px; font-style:normal; font-variant:normal; font-weight:500; font-stretch:normal; text-align:center; text-anchor:start; font-family:monospace} .wirename:hover {fill:blue} .gate {color:#000; fill:#aaa; fill-opacity: 1;stroke:#000; stroke-width:1; stroke-opacity:1} .dff {color:#000; fill:#777; fill-opacity: 1; stroke:#000; stroke-width:1; stroke-opacity:1} .dff:hover {fill:#ff7 !important; } .gate:hover {fill:red !important; } .port {color:#000; fill:#cce; fill-opacity:1; stroke:#000; stroke-width:1; stroke-opacity:1} .port:hover {fill:#aaf !important; } .bind {color:#000; fill:#ecc; fill-opacity:1; stroke:#000; stroke-width:1; stroke-opacity:1} .bind:hover {fill:#faa !important; } .siglabel {fill:#eee; fill-opacity:1; stroke:#ccc; stroke-width:1} .slicelabel {font-size:12px; font-family:monospace; text-anchor:middle; font-weight:500; paint-order:stroke; stroke:#fff; stroke-width:3; fill:#000} .bodylabel {font-size:12px; font-family:monospace; text-anchor:middle; font-weight:500; fill:#000} .wire {fill:none; stroke:#000; stroke-width:1; stroke-opacity:1} .wire.vector {stroke-width:3} .wire.zeroer {stroke-width:0.5; stroke-dasharray:2,2} .grid {fill:#fff; fill-opacity:1; stroke:none}"];
      }
      module.exports = insertSVGTemplateAssign;
    }
  });

  // lib/render-assign.js
  var require_render_assign = __commonJS({
    "lib/render-assign.js"(exports, module) {
      "use strict";
      var render = require_render();
      var drawBoxes = require_draw_boxes();
      var drawBody = require_draw_body();
      var insertSVGTemplateAssign = require_insert_svg_template_assign();
      var { getLabelWidth } = require_font_metrics();
      var { firstChildIdx, getAttrs, leafDisplay, outDisplay, inlineDisplay, isPinOp, pinLabels } = require_tree_utils();
      var { portBoxWidth, dirInBoxWidth, dirOutBoxWidth, textWidth } = drawBoxes;
      var grid = 32;
      var ceilGrid = (n) => grid * Math.ceil(n / grid);
      var BOX_PAD_X = 4;
      var MIN_BOX_W = 32;
      var MIN_PASSTHRU_PX = 48;
      var boxW = (visible, fontWidth) => Math.max(getLabelWidth(visible, fontWidth) + 2 * BOX_PAD_X, MIN_BOX_W);
      var outBoxW = (tree, fontWidth) => boxW(outDisplay(tree), fontWidth);
      var leafBoxW = (visible, fontWidth) => getLabelWidth(visible, fontWidth) + 2 * BOX_PAD_X;
      var inlineBoxW = (visible, fontWidth) => visible ? boxW(visible, fontWidth) : 16;
      var leafNodeOf = (branch) => Array.isArray(branch) ? branch[0] : branch;
      var gateSize = (type, fontWidth, attrs) => {
        const body = drawBody(type, 0, 0, fontWidth, attrs);
        return {
          w: body[1].w || 0,
          h: body[1].h || 0
        };
      };
      var eqBoxW = (node, fontWidth, midTree) => {
        const attrs = getAttrs(node) || {};
        if (attrs.dir === "out") return dirOutBoxWidth(textWidth(outDisplay(node), fontWidth));
        if (attrs.dir === "in") return dirInBoxWidth(textWidth(outDisplay(node), fontWidth));
        return midTree ? inlineBoxW(inlineDisplay(node), fontWidth) : outBoxW(node, fontWidth);
      };
      var portBoxW = (node, fontWidth) => {
        const attrs = getAttrs(node) || {};
        const labels = pinLabels(node[0].name, attrs);
        return portBoxWidth(
          textWidth(labels.instance, fontWidth),
          textWidth(labels.pin, fontWidth)
        );
      };
      var leafConeW = (node, fontWidth) => {
        const op = node[0] && node[0].name;
        if (isPinOp(op)) return portBoxW(node, fontWidth);
        const attrs = getAttrs(node);
        if (attrs && attrs.dir === "in") {
          return dirInBoxWidth(textWidth(leafDisplay(node), fontWidth));
        }
        return leafBoxW(leafDisplay(node), fontWidth);
      };
      var measureExtents = (node, acc, isRoot, fontWidth) => {
        if (!Array.isArray(node)) {
          const fx = node && typeof node.fx === "number" ? node.fx : 0;
          acc.left = Math.max(acc.left, leafBoxW(leafDisplay(node), fontWidth) - fx);
          return;
        }
        const start = firstChildIdx(node);
        const ilen = node.length;
        if (ilen === start) {
          const fx = node[0].fx || 0;
          acc.left = Math.max(acc.left, leafConeW(node, fontWidth) - fx);
          return;
        }
        if (node[0].name === "=" && ilen > start + 1) {
          if (isRoot) {
            acc.root = Math.max(acc.root, eqBoxW(node, fontWidth, false));
          } else {
            const fx = node[0].fx || 0;
            acc.left = Math.max(acc.left, eqBoxW(node, fontWidth, true) - fx);
          }
          measureExtents(node[start + 1], acc, false, fontWidth);
          return;
        }
        if (isPinOp(node[0].name) && ilen > start) {
          const w = portBoxW(node, fontWidth);
          if (isRoot) {
            acc.root = Math.max(acc.root, w);
          } else {
            const fx = node[0].fx || 0;
            acc.left = Math.max(acc.left, w - fx);
          }
          measureExtents(node[start], acc, false, fontWidth);
          return;
        }
        for (let i = start; i < ilen; i++) {
          measureExtents(node[i], acc, false, fontWidth);
        }
      };
      var getNumChannels = (node) => {
        let downward = 0;
        let upward = 0;
        const y = node[0].y;
        const start = firstChildIdx(node);
        const ilen = node.length;
        for (let i = start; i < ilen; i++) {
          const child = node[i];
          if (!Array.isArray(child)) continue;
          const inputYdx = y + (i - start - (ilen - start - 1) / 2) * 2;
          if (child[0].y > inputYdx) {
            downward++;
          } else if (child[0].y < inputYdx) {
            upward++;
          }
        }
        const nChannels = Math.max(downward, upward);
        return nChannels;
      };
      var collectSlacks = (node, slacks, fontWidth) => {
        if (!Array.isArray(node)) return;
        const start = firstChildIdx(node);
        const ilen = node.length;
        const nChildren = ilen - start;
        if (nChildren > 0) {
          const name = node[0].name;
          if (name === "=") {
            if (nChildren > 1) collectSlacks(node[start + 1], slacks, fontWidth);
            return;
          }
          if (isPinOp(name)) {
            if (nChildren > 0) collectSlacks(node[start], slacks, fontWidth);
            return;
          }
          const { w } = gateSize(name, fontWidth, getAttrs(node));
          const routingSpace = drawBody.isShape(name) ? 0 : getNumChannels(node) * 8;
          const extra = w + routingSpace - (grid + 1 >> 1);
          if (extra > 0) {
            const col = node[0].x;
            slacks[col] = Math.max(slacks[col] || 0, extra);
          }
        }
        for (let i = start; i < ilen; i++) {
          collectSlacks(node[i], slacks, fontWidth);
        }
      };
      var shiftFxSubtree = (branch, delta) => {
        if (!branch) return;
        if (Array.isArray(branch)) {
          const node = leafNodeOf(branch);
          if (node && typeof node.fx === "number") node.fx -= delta;
          const start = firstChildIdx(branch);
          const ilen = branch.length;
          for (let i = start; i < ilen; i++) {
            shiftFxSubtree(branch[i], delta);
          }
        } else if (typeof branch === "object") {
          if (typeof branch.fx === "number") branch.fx -= delta;
        }
      };
      var shiftInlineExprs = (node, isRoot, fontWidth) => {
        if (!Array.isArray(node)) return;
        const start = firstChildIdx(node);
        const ilen = node.length;
        const op = node[0].name;
        if (op === "=" && ilen > start + 1) {
          if (!isRoot) {
            const exprBranch = node[start + 1];
            const exprNode = leafNodeOf(exprBranch);
            const gap = node[0].fx - exprNode.fx;
            const need = eqBoxW(node, fontWidth, true) + MIN_PASSTHRU_PX - gap;
            if (need > 0) {
              shiftFxSubtree(exprBranch, need);
            }
          }
          shiftInlineExprs(node[start + 1], false, fontWidth);
          return;
        }
        if (isPinOp(op) && ilen > start) {
          if (!isRoot) {
            const exprBranch = node[start];
            const exprNode = leafNodeOf(exprBranch);
            const gap = node[0].fx - exprNode.fx;
            const need = portBoxW(node, fontWidth) + MIN_PASSTHRU_PX - gap;
            if (need > 0) {
              shiftFxSubtree(exprBranch, need);
            }
          }
          shiftInlineExprs(node[start], false, fontWidth);
          return;
        }
        for (let i = start; i < ilen; i++) {
          shiftInlineExprs(node[i], false, fontWidth);
        }
      };
      var computeTrailing = (slacks, xmax) => {
        const trailing = Array.from({ length: xmax + 1 }, () => 0);
        for (let x = xmax - 1; x >= 0; x--) {
          trailing[x] = trailing[x + 1] + (slacks[x] || 0);
        }
        return trailing;
      };
      var pixelFx = (x, xmax, trailing) => 32 * (xmax - x) + (trailing[x] || 0);
      var setNodeFxFy = (layoutNode, xmax, trailing) => {
        layoutNode.fx = pixelFx(layoutNode.x, xmax, trailing);
        layoutNode.fy = 8 * layoutNode.y;
      };
      var assignFx = (node, xmax, trailing) => {
        if (!Array.isArray(node)) {
          setNodeFxFy(node, xmax, trailing);
          return;
        }
        const start = firstChildIdx(node);
        const ilen = node.length;
        setNodeFxFy(node[0], xmax, trailing);
        if (node[0].name === "=" && ilen > start + 1) {
          const nameBranch = node[start];
          const nameNode = Array.isArray(nameBranch) ? nameBranch[0] : nameBranch;
          setNodeFxFy(nameNode, xmax, trailing);
          assignFx(node[start + 1], xmax, trailing);
          return;
        }
        for (let i = start; i < ilen; i++) {
          assignFx(node[i], xmax, trailing);
        }
      };
      function renderAssign(index, source) {
        if (drawBoxes.resetCallCount) drawBoxes.resetCallCount();
        let state = { x: 0, y: 2, xmax: 0 };
        const tree = source.assign;
        const config = source.config || {};
        const fontWidth = config.fontWidth || 7.23;
        const treeSpacing = config.treeSpacing || 16;
        const ilen = tree.length;
        const treeSpacingY = Math.round(treeSpacing / 8);
        for (let i = 0; i < ilen; i++) {
          state = render(tree[i], state);
          state.x++;
          if (i < ilen - 1) {
            state.y += treeSpacingY;
          }
        }
        const xmax = state.xmax;
        const trailings = Array.from({ length: ilen }, () => 0);
        let totalSlack = 0;
        for (let i = 0; i < ilen; i++) {
          const slacks = [];
          collectSlacks(tree[i], slacks, fontWidth);
          const trailing = computeTrailing(slacks, xmax);
          trailings[i] = trailing;
          const coneSlack = trailing[0] || 0;
          if (coneSlack > totalSlack) totalSlack = coneSlack;
        }
        const acc = { left: 0, root: 0 };
        for (let i = 0; i < ilen; i++) {
          assignFx(tree[i], xmax, trailings[i]);
          shiftInlineExprs(tree[i], true, fontWidth);
          measureExtents(tree[i], acc, true, fontWidth);
        }
        const leftPad = ceilGrid(Math.max(0, acc.left));
        const rightPad = ceilGrid(Math.max(0, acc.root - (grid + 1)));
        const svg = ["g"];
        for (let i = 0; i < ilen; i++) {
          svg.push(drawBoxes(tree[i], xmax, true, fontWidth));
        }
        const width = leftPad + 32 * (xmax + 1) + 1 + rightPad + totalSlack;
        const height = 8 * (state.y + 1) - 7;
        return [
          "svg",
          {
            id: "svgcontent_" + index,
            viewBox: "0 0 " + width + " " + height,
            width,
            height
          },
          ...index === 0 ? [insertSVGTemplateAssign()] : [],
          ["g", { transform: "translate(" + (leftPad + 0.5) + ", 0.5)" }, svg]
        ];
      }
      module.exports = renderAssign;
    }
  });

  // node_modules/estraverse/estraverse.js
  var require_estraverse = __commonJS({
    "node_modules/estraverse/estraverse.js"(exports) {
      (function clone(exports2) {
        "use strict";
        var Syntax, VisitorOption, VisitorKeys, BREAK, SKIP, REMOVE;
        function deepCopy(obj) {
          var ret = {}, key, val;
          for (key in obj) {
            if (obj.hasOwnProperty(key)) {
              val = obj[key];
              if (typeof val === "object" && val !== null) {
                ret[key] = deepCopy(val);
              } else {
                ret[key] = val;
              }
            }
          }
          return ret;
        }
        function upperBound(array, func) {
          var diff, len, i, current;
          len = array.length;
          i = 0;
          while (len) {
            diff = len >>> 1;
            current = i + diff;
            if (func(array[current])) {
              len = diff;
            } else {
              i = current + 1;
              len -= diff + 1;
            }
          }
          return i;
        }
        Syntax = {
          AssignmentExpression: "AssignmentExpression",
          AssignmentPattern: "AssignmentPattern",
          ArrayExpression: "ArrayExpression",
          ArrayPattern: "ArrayPattern",
          ArrowFunctionExpression: "ArrowFunctionExpression",
          AwaitExpression: "AwaitExpression",
          // CAUTION: It's deferred to ES7.
          BlockStatement: "BlockStatement",
          BinaryExpression: "BinaryExpression",
          BreakStatement: "BreakStatement",
          CallExpression: "CallExpression",
          CatchClause: "CatchClause",
          ChainExpression: "ChainExpression",
          ClassBody: "ClassBody",
          ClassDeclaration: "ClassDeclaration",
          ClassExpression: "ClassExpression",
          ComprehensionBlock: "ComprehensionBlock",
          // CAUTION: It's deferred to ES7.
          ComprehensionExpression: "ComprehensionExpression",
          // CAUTION: It's deferred to ES7.
          ConditionalExpression: "ConditionalExpression",
          ContinueStatement: "ContinueStatement",
          DebuggerStatement: "DebuggerStatement",
          DirectiveStatement: "DirectiveStatement",
          DoWhileStatement: "DoWhileStatement",
          EmptyStatement: "EmptyStatement",
          ExportAllDeclaration: "ExportAllDeclaration",
          ExportDefaultDeclaration: "ExportDefaultDeclaration",
          ExportNamedDeclaration: "ExportNamedDeclaration",
          ExportSpecifier: "ExportSpecifier",
          ExpressionStatement: "ExpressionStatement",
          ForStatement: "ForStatement",
          ForInStatement: "ForInStatement",
          ForOfStatement: "ForOfStatement",
          FunctionDeclaration: "FunctionDeclaration",
          FunctionExpression: "FunctionExpression",
          GeneratorExpression: "GeneratorExpression",
          // CAUTION: It's deferred to ES7.
          Identifier: "Identifier",
          IfStatement: "IfStatement",
          ImportExpression: "ImportExpression",
          ImportDeclaration: "ImportDeclaration",
          ImportDefaultSpecifier: "ImportDefaultSpecifier",
          ImportNamespaceSpecifier: "ImportNamespaceSpecifier",
          ImportSpecifier: "ImportSpecifier",
          Literal: "Literal",
          LabeledStatement: "LabeledStatement",
          LogicalExpression: "LogicalExpression",
          MemberExpression: "MemberExpression",
          MetaProperty: "MetaProperty",
          MethodDefinition: "MethodDefinition",
          ModuleSpecifier: "ModuleSpecifier",
          NewExpression: "NewExpression",
          ObjectExpression: "ObjectExpression",
          ObjectPattern: "ObjectPattern",
          PrivateIdentifier: "PrivateIdentifier",
          Program: "Program",
          Property: "Property",
          PropertyDefinition: "PropertyDefinition",
          RestElement: "RestElement",
          ReturnStatement: "ReturnStatement",
          SequenceExpression: "SequenceExpression",
          SpreadElement: "SpreadElement",
          Super: "Super",
          SwitchStatement: "SwitchStatement",
          SwitchCase: "SwitchCase",
          TaggedTemplateExpression: "TaggedTemplateExpression",
          TemplateElement: "TemplateElement",
          TemplateLiteral: "TemplateLiteral",
          ThisExpression: "ThisExpression",
          ThrowStatement: "ThrowStatement",
          TryStatement: "TryStatement",
          UnaryExpression: "UnaryExpression",
          UpdateExpression: "UpdateExpression",
          VariableDeclaration: "VariableDeclaration",
          VariableDeclarator: "VariableDeclarator",
          WhileStatement: "WhileStatement",
          WithStatement: "WithStatement",
          YieldExpression: "YieldExpression"
        };
        VisitorKeys = {
          AssignmentExpression: ["left", "right"],
          AssignmentPattern: ["left", "right"],
          ArrayExpression: ["elements"],
          ArrayPattern: ["elements"],
          ArrowFunctionExpression: ["params", "body"],
          AwaitExpression: ["argument"],
          // CAUTION: It's deferred to ES7.
          BlockStatement: ["body"],
          BinaryExpression: ["left", "right"],
          BreakStatement: ["label"],
          CallExpression: ["callee", "arguments"],
          CatchClause: ["param", "body"],
          ChainExpression: ["expression"],
          ClassBody: ["body"],
          ClassDeclaration: ["id", "superClass", "body"],
          ClassExpression: ["id", "superClass", "body"],
          ComprehensionBlock: ["left", "right"],
          // CAUTION: It's deferred to ES7.
          ComprehensionExpression: ["blocks", "filter", "body"],
          // CAUTION: It's deferred to ES7.
          ConditionalExpression: ["test", "consequent", "alternate"],
          ContinueStatement: ["label"],
          DebuggerStatement: [],
          DirectiveStatement: [],
          DoWhileStatement: ["body", "test"],
          EmptyStatement: [],
          ExportAllDeclaration: ["source"],
          ExportDefaultDeclaration: ["declaration"],
          ExportNamedDeclaration: ["declaration", "specifiers", "source"],
          ExportSpecifier: ["exported", "local"],
          ExpressionStatement: ["expression"],
          ForStatement: ["init", "test", "update", "body"],
          ForInStatement: ["left", "right", "body"],
          ForOfStatement: ["left", "right", "body"],
          FunctionDeclaration: ["id", "params", "body"],
          FunctionExpression: ["id", "params", "body"],
          GeneratorExpression: ["blocks", "filter", "body"],
          // CAUTION: It's deferred to ES7.
          Identifier: [],
          IfStatement: ["test", "consequent", "alternate"],
          ImportExpression: ["source"],
          ImportDeclaration: ["specifiers", "source"],
          ImportDefaultSpecifier: ["local"],
          ImportNamespaceSpecifier: ["local"],
          ImportSpecifier: ["imported", "local"],
          Literal: [],
          LabeledStatement: ["label", "body"],
          LogicalExpression: ["left", "right"],
          MemberExpression: ["object", "property"],
          MetaProperty: ["meta", "property"],
          MethodDefinition: ["key", "value"],
          ModuleSpecifier: [],
          NewExpression: ["callee", "arguments"],
          ObjectExpression: ["properties"],
          ObjectPattern: ["properties"],
          PrivateIdentifier: [],
          Program: ["body"],
          Property: ["key", "value"],
          PropertyDefinition: ["key", "value"],
          RestElement: ["argument"],
          ReturnStatement: ["argument"],
          SequenceExpression: ["expressions"],
          SpreadElement: ["argument"],
          Super: [],
          SwitchStatement: ["discriminant", "cases"],
          SwitchCase: ["test", "consequent"],
          TaggedTemplateExpression: ["tag", "quasi"],
          TemplateElement: [],
          TemplateLiteral: ["quasis", "expressions"],
          ThisExpression: [],
          ThrowStatement: ["argument"],
          TryStatement: ["block", "handler", "finalizer"],
          UnaryExpression: ["argument"],
          UpdateExpression: ["argument"],
          VariableDeclaration: ["declarations"],
          VariableDeclarator: ["id", "init"],
          WhileStatement: ["test", "body"],
          WithStatement: ["object", "body"],
          YieldExpression: ["argument"]
        };
        BREAK = {};
        SKIP = {};
        REMOVE = {};
        VisitorOption = {
          Break: BREAK,
          Skip: SKIP,
          Remove: REMOVE
        };
        function Reference(parent, key) {
          this.parent = parent;
          this.key = key;
        }
        Reference.prototype.replace = function replace2(node) {
          this.parent[this.key] = node;
        };
        Reference.prototype.remove = function remove() {
          if (Array.isArray(this.parent)) {
            this.parent.splice(this.key, 1);
            return true;
          } else {
            this.replace(null);
            return false;
          }
        };
        function Element(node, path, wrap, ref) {
          this.node = node;
          this.path = path;
          this.wrap = wrap;
          this.ref = ref;
        }
        function Controller() {
        }
        Controller.prototype.path = function path() {
          var i, iz, j, jz, result, element;
          function addToPath(result2, path2) {
            if (Array.isArray(path2)) {
              for (j = 0, jz = path2.length; j < jz; ++j) {
                result2.push(path2[j]);
              }
            } else {
              result2.push(path2);
            }
          }
          if (!this.__current.path) {
            return null;
          }
          result = [];
          for (i = 2, iz = this.__leavelist.length; i < iz; ++i) {
            element = this.__leavelist[i];
            addToPath(result, element.path);
          }
          addToPath(result, this.__current.path);
          return result;
        };
        Controller.prototype.type = function() {
          var node = this.current();
          return node.type || this.__current.wrap;
        };
        Controller.prototype.parents = function parents() {
          var i, iz, result;
          result = [];
          for (i = 1, iz = this.__leavelist.length; i < iz; ++i) {
            result.push(this.__leavelist[i].node);
          }
          return result;
        };
        Controller.prototype.current = function current() {
          return this.__current.node;
        };
        Controller.prototype.__execute = function __execute(callback, element) {
          var previous, result;
          result = void 0;
          previous = this.__current;
          this.__current = element;
          this.__state = null;
          if (callback) {
            result = callback.call(this, element.node, this.__leavelist[this.__leavelist.length - 1].node);
          }
          this.__current = previous;
          return result;
        };
        Controller.prototype.notify = function notify(flag) {
          this.__state = flag;
        };
        Controller.prototype.skip = function() {
          this.notify(SKIP);
        };
        Controller.prototype["break"] = function() {
          this.notify(BREAK);
        };
        Controller.prototype.remove = function() {
          this.notify(REMOVE);
        };
        Controller.prototype.__initialize = function(root, visitor) {
          this.visitor = visitor;
          this.root = root;
          this.__worklist = [];
          this.__leavelist = [];
          this.__current = null;
          this.__state = null;
          this.__fallback = null;
          if (visitor.fallback === "iteration") {
            this.__fallback = Object.keys;
          } else if (typeof visitor.fallback === "function") {
            this.__fallback = visitor.fallback;
          }
          this.__keys = VisitorKeys;
          if (visitor.keys) {
            this.__keys = Object.assign(Object.create(this.__keys), visitor.keys);
          }
        };
        function isNode(node) {
          if (node == null) {
            return false;
          }
          return typeof node === "object" && typeof node.type === "string";
        }
        function isProperty(nodeType, key) {
          return (nodeType === Syntax.ObjectExpression || nodeType === Syntax.ObjectPattern) && "properties" === key;
        }
        function candidateExistsInLeaveList(leavelist, candidate) {
          for (var i = leavelist.length - 1; i >= 0; --i) {
            if (leavelist[i].node === candidate) {
              return true;
            }
          }
          return false;
        }
        Controller.prototype.traverse = function traverse2(root, visitor) {
          var worklist, leavelist, element, node, nodeType, ret, key, current, current2, candidates, candidate, sentinel;
          this.__initialize(root, visitor);
          sentinel = {};
          worklist = this.__worklist;
          leavelist = this.__leavelist;
          worklist.push(new Element(root, null, null, null));
          leavelist.push(new Element(null, null, null, null));
          while (worklist.length) {
            element = worklist.pop();
            if (element === sentinel) {
              element = leavelist.pop();
              ret = this.__execute(visitor.leave, element);
              if (this.__state === BREAK || ret === BREAK) {
                return;
              }
              continue;
            }
            if (element.node) {
              ret = this.__execute(visitor.enter, element);
              if (this.__state === BREAK || ret === BREAK) {
                return;
              }
              worklist.push(sentinel);
              leavelist.push(element);
              if (this.__state === SKIP || ret === SKIP) {
                continue;
              }
              node = element.node;
              nodeType = node.type || element.wrap;
              candidates = this.__keys[nodeType];
              if (!candidates) {
                if (this.__fallback) {
                  candidates = this.__fallback(node);
                } else {
                  throw new Error("Unknown node type " + nodeType + ".");
                }
              }
              current = candidates.length;
              while ((current -= 1) >= 0) {
                key = candidates[current];
                candidate = node[key];
                if (!candidate) {
                  continue;
                }
                if (Array.isArray(candidate)) {
                  current2 = candidate.length;
                  while ((current2 -= 1) >= 0) {
                    if (!candidate[current2]) {
                      continue;
                    }
                    if (candidateExistsInLeaveList(leavelist, candidate[current2])) {
                      continue;
                    }
                    if (isProperty(nodeType, candidates[current])) {
                      element = new Element(candidate[current2], [key, current2], "Property", null);
                    } else if (isNode(candidate[current2])) {
                      element = new Element(candidate[current2], [key, current2], null, null);
                    } else {
                      continue;
                    }
                    worklist.push(element);
                  }
                } else if (isNode(candidate)) {
                  if (candidateExistsInLeaveList(leavelist, candidate)) {
                    continue;
                  }
                  worklist.push(new Element(candidate, key, null, null));
                }
              }
            }
          }
        };
        Controller.prototype.replace = function replace2(root, visitor) {
          var worklist, leavelist, node, nodeType, target, element, current, current2, candidates, candidate, sentinel, outer, key;
          function removeElem(element2) {
            var i, key2, nextElem, parent;
            if (element2.ref.remove()) {
              key2 = element2.ref.key;
              parent = element2.ref.parent;
              i = worklist.length;
              while (i--) {
                nextElem = worklist[i];
                if (nextElem.ref && nextElem.ref.parent === parent) {
                  if (nextElem.ref.key < key2) {
                    break;
                  }
                  --nextElem.ref.key;
                }
              }
            }
          }
          this.__initialize(root, visitor);
          sentinel = {};
          worklist = this.__worklist;
          leavelist = this.__leavelist;
          outer = {
            root
          };
          element = new Element(root, null, null, new Reference(outer, "root"));
          worklist.push(element);
          leavelist.push(element);
          while (worklist.length) {
            element = worklist.pop();
            if (element === sentinel) {
              element = leavelist.pop();
              target = this.__execute(visitor.leave, element);
              if (target !== void 0 && target !== BREAK && target !== SKIP && target !== REMOVE) {
                element.ref.replace(target);
              }
              if (this.__state === REMOVE || target === REMOVE) {
                removeElem(element);
              }
              if (this.__state === BREAK || target === BREAK) {
                return outer.root;
              }
              continue;
            }
            target = this.__execute(visitor.enter, element);
            if (target !== void 0 && target !== BREAK && target !== SKIP && target !== REMOVE) {
              element.ref.replace(target);
              element.node = target;
            }
            if (this.__state === REMOVE || target === REMOVE) {
              removeElem(element);
              element.node = null;
            }
            if (this.__state === BREAK || target === BREAK) {
              return outer.root;
            }
            node = element.node;
            if (!node) {
              continue;
            }
            worklist.push(sentinel);
            leavelist.push(element);
            if (this.__state === SKIP || target === SKIP) {
              continue;
            }
            nodeType = node.type || element.wrap;
            candidates = this.__keys[nodeType];
            if (!candidates) {
              if (this.__fallback) {
                candidates = this.__fallback(node);
              } else {
                throw new Error("Unknown node type " + nodeType + ".");
              }
            }
            current = candidates.length;
            while ((current -= 1) >= 0) {
              key = candidates[current];
              candidate = node[key];
              if (!candidate) {
                continue;
              }
              if (Array.isArray(candidate)) {
                current2 = candidate.length;
                while ((current2 -= 1) >= 0) {
                  if (!candidate[current2]) {
                    continue;
                  }
                  if (isProperty(nodeType, candidates[current])) {
                    element = new Element(candidate[current2], [key, current2], "Property", new Reference(candidate, current2));
                  } else if (isNode(candidate[current2])) {
                    element = new Element(candidate[current2], [key, current2], null, new Reference(candidate, current2));
                  } else {
                    continue;
                  }
                  worklist.push(element);
                }
              } else if (isNode(candidate)) {
                worklist.push(new Element(candidate, key, null, new Reference(node, key)));
              }
            }
          }
          return outer.root;
        };
        function traverse(root, visitor) {
          var controller = new Controller();
          return controller.traverse(root, visitor);
        }
        function replace(root, visitor) {
          var controller = new Controller();
          return controller.replace(root, visitor);
        }
        function extendCommentRange(comment, tokens) {
          var target;
          target = upperBound(tokens, function search(token) {
            return token.range[0] > comment.range[0];
          });
          comment.extendedRange = [comment.range[0], comment.range[1]];
          if (target !== tokens.length) {
            comment.extendedRange[1] = tokens[target].range[0];
          }
          target -= 1;
          if (target >= 0) {
            comment.extendedRange[0] = tokens[target].range[1];
          }
          return comment;
        }
        function attachComments(tree, providedComments, tokens) {
          var comments = [], comment, len, i, cursor;
          if (!tree.range) {
            throw new Error("attachComments needs range information");
          }
          if (!tokens.length) {
            if (providedComments.length) {
              for (i = 0, len = providedComments.length; i < len; i += 1) {
                comment = deepCopy(providedComments[i]);
                comment.extendedRange = [0, tree.range[0]];
                comments.push(comment);
              }
              tree.leadingComments = comments;
            }
            return tree;
          }
          for (i = 0, len = providedComments.length; i < len; i += 1) {
            comments.push(extendCommentRange(deepCopy(providedComments[i]), tokens));
          }
          cursor = 0;
          traverse(tree, {
            enter: function(node) {
              var comment2;
              while (cursor < comments.length) {
                comment2 = comments[cursor];
                if (comment2.extendedRange[1] > node.range[0]) {
                  break;
                }
                if (comment2.extendedRange[1] === node.range[0]) {
                  if (!node.leadingComments) {
                    node.leadingComments = [];
                  }
                  node.leadingComments.push(comment2);
                  comments.splice(cursor, 1);
                } else {
                  cursor += 1;
                }
              }
              if (cursor === comments.length) {
                return VisitorOption.Break;
              }
              if (comments[cursor].extendedRange[0] > node.range[1]) {
                return VisitorOption.Skip;
              }
            }
          });
          cursor = 0;
          traverse(tree, {
            leave: function(node) {
              var comment2;
              while (cursor < comments.length) {
                comment2 = comments[cursor];
                if (node.range[1] < comment2.extendedRange[0]) {
                  break;
                }
                if (node.range[1] === comment2.extendedRange[0]) {
                  if (!node.trailingComments) {
                    node.trailingComments = [];
                  }
                  node.trailingComments.push(comment2);
                  comments.splice(cursor, 1);
                } else {
                  cursor += 1;
                }
              }
              if (cursor === comments.length) {
                return VisitorOption.Break;
              }
              if (comments[cursor].extendedRange[0] > node.range[1]) {
                return VisitorOption.Skip;
              }
            }
          });
          return tree;
        }
        exports2.Syntax = Syntax;
        exports2.traverse = traverse;
        exports2.replace = replace;
        exports2.attachComments = attachComments;
        exports2.VisitorKeys = VisitorKeys;
        exports2.VisitorOption = VisitorOption;
        exports2.Controller = Controller;
        exports2.cloneEnvironment = function() {
          return clone({});
        };
        return exports2;
      })(exports);
    }
  });

  // lib/r.js
  var require_r = __commonJS({
    "lib/r.js"(exports, module) {
      "use strict";
      var estraverse = require_estraverse();
      var renderAssign = require_render_assign();
      var Syntax = estraverse.Syntax;
      function r(tree, options) {
        let res;
        estraverse.traverse(tree, {
          leave: function(node) {
            switch (node.type) {
              case Syntax.Identifier:
                node.aaa = node.name;
                break;
              case Syntax.BinaryExpression:
              case Syntax.LogicalExpression:
                node.aaa = [node.operator, node.left.aaa, node.right.aaa];
                break;
              case Syntax.UnaryExpression:
                node.aaa = [node.operator, node.argument.aaa];
                break;
              case Syntax.AssignmentExpression:
                node.aaa = [node.left.aaa, node.right.aaa];
                break;
              case Syntax.ExpressionStatement:
                node.aaa = node.expression.aaa;
                break;
              case Syntax.Program:
                res = { assign: node.body.map(function(e) {
                  return e.aaa;
                }) };
                break;
              default:
                node.aaa = "unknown";
            }
          }
        });
        return renderAssign(options.index, res);
      }
      module.exports = r;
    }
  });

  // node_modules/onml/gen-svg.js
  var require_gen_svg = __commonJS({
    "node_modules/onml/gen-svg.js"(exports, module) {
      "use strict";
      var w3 = {
        svg: "http://www.w3.org/2000/svg",
        xlink: "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/XML/1998/namespace"
      };
      module.exports = (w, h) => ["svg", {
        xmlns: w3.svg,
        "xmlns:xlink": w3.xlink,
        width: w,
        height: h,
        viewBox: "0 0 " + w + " " + h
      }];
    }
  });

  // node_modules/onml/tt.js
  var require_tt = __commonJS({
    "node_modules/onml/tt.js"(exports, module) {
      "use strict";
      module.exports = (x, y, obj) => {
        let objt = {};
        if (x || y) {
          const tt = [x || 0].concat(y ? [y] : []);
          objt = { transform: "translate(" + tt.join(",") + ")" };
        }
        obj = typeof obj === "object" ? obj : {};
        return Object.assign(objt, obj);
      };
    }
  });

  // lib/B612.js
  var require_B612 = __commonJS({
    "lib/B612.js"(exports) {
      "use strict";
      exports["B612"] = function() {
        const table = [
          "24",
          "30",
          "36",
          "40",
          "42",
          "48",
          "54",
          "60",
          "63",
          "66",
          "72",
          "78",
          "84",
          "90",
          "96",
          "102",
          "108",
          "114",
          "120",
          "77.890625"
        ], baseSize = 120, height = 147.34375, descent = 51.5703125, defaultWidth = 96, re = new RegExp("(['\\|])|([,;])|([\\.:Ii])|([j])|([!l])|([\"frt])|([\\(\\)\\-J\\[s])|([=\\]cz])|([a])|([\\$\\*/\\?FLS\\\\_`ekvxy])|([\\+CEKPTYZbdghnopqu\\}])|([0123456789<>ABDGRVX])|([&HU])|([N\\^w~])|([OQ])|([#])|([%Mm])|([W])|([@])|([\\{])");
        return function(fontSize) {
          const ratio = fontSize / baseSize;
          const getIndex = (ch) => {
            const m = ch.match(re);
            if (m !== null) {
              for (let i = 0; i < table.length; i += 1)
                if (m[i + 1] !== void 0)
                  return i;
            }
          };
          const getWidth = (str) => {
            return str.split("").reduce((acc, e) => acc + (table[getIndex(e)] || defaultWidth) * ratio, 0);
          };
          return {
            getHeight: function() {
              return ratio * height;
            },
            getDescent: function() {
              return ratio * descent;
            },
            getWidth
          };
        };
      };
    }
  });

  // lib/fir-forest.js
  var require_fir_forest = __commonJS({
    "lib/fir-forest.js"(exports, module) {
      "use strict";
      var tt = require_tt();
      var { B612 } = require_B612();
      var f = B612()(16);
      var grid = 32;
      var ceil = (n, step) => step * Math.ceil(n / step);
      var widther = (w) => w === 0 ? "zeroer" : w === 1 ? "scalar" : "vector";
      var signed = (node) => (node.signed ? "" : "un") + "signed";
      var siglabel = (node) => (node.signed ? "" : "un") + "siglabel";
      var symbols = {
        andr: "&",
        orr: "\u22651",
        xorr: "=1",
        neg: "neg",
        not: "not",
        add: "+",
        sub: "-",
        mul: "*",
        div: "/",
        rem: "%",
        lt: "<",
        leq: "\u2264",
        gt: ">",
        geq: "\u2265",
        eq: "=",
        neq: "\u2260",
        dshl: "<<",
        dshr: ">>",
        and: "&",
        or: "\u22651",
        xor: "=1",
        cat: "}",
        validif: "vif"
      };
      var renderLiteral = (node, ch) => {
        const label = node.value.toString();
        const w = ceil(f.getWidth(label) + 5, grid);
        const h = Math.max(ch, grid);
        const res = [
          "g",
          { w, h, id: "literal" },
          ["title", {}, node.width],
          ["rect", { class: "literal", width: w - 4, height: h - 4, x: 2, y: -h / 2 + 2 }],
          ["text", {
            class: siglabel(node),
            x: w / 2,
            y: 5
          }, label]
        ];
        return res;
      };
      var renderParameter = (node, ch) => {
        const label = node.name.toString();
        const w = ceil(f.getWidth(label) + 5, grid);
        const h = Math.max(ch, grid);
        const res = [
          "g",
          { w, h },
          ["rect", { class: "literal", width: w - 4, height: h - 4, x: 2, y: -h / 2 + 2 }],
          ["text", { class: "parameter", x: w / 2, y: 5 }, label]
        ];
        return res;
      };
      var renderWire = (node, ch, reuse) => {
        const label = node.name;
        const w = ceil(f.getWidth(label), grid);
        const k = f.getHeight() / 2 + 1 | 0;
        const h = Math.max(ch, 2 * k + 8);
        const res = ["g", { w, h }].concat(
          reuse ? [] : [["path", {
            class: "mark " + signed(node),
            d: ["M", 0, -k, "l", w, 0, "l", 0, 2 * k, "l", -w, 0, "z"]
          }]],
          [["text", {
            class: siglabel(node),
            x: w / 2,
            y: k - 4
          }, node.name]]
        );
        return res;
      };
      var regShapeD = (hbox, wbox, reset) => [
        "m",
        0,
        hbox / 2 - 2,
        "v",
        4 - hbox
      ].concat(
        reset ? [
          "h",
          wbox / 2 - 4,
          "a",
          4,
          4,
          0,
          0,
          0,
          8,
          0,
          "h",
          wbox / 2 - 4
        ] : [
          "h",
          wbox
        ],
        [
          "v",
          hbox - 4,
          "h",
          6 - wbox / 2,
          "l",
          -6,
          -8,
          -6,
          8,
          "z"
        ]
      );
      var renderReg = (node, ch, reuse) => {
        const label = node.name;
        const w = ceil(f.getWidth(label), grid);
        const k = f.getHeight() / 2 + 1 | 0;
        const h = Math.max(ch, 2 * k + 8);
        const hbox = Math.min(h, 2 * grid);
        const res = ["g", { w: w + 2 * grid, h }];
        if (!reuse) {
          return res.concat([
            ["path", {
              class: ["dff", signed(node), widther(node.width)],
              d: regShapeD(hbox, grid, node.type === "regr")
            }],
            ["path", {
              class: [signed(node), widther(node.width)],
              d: ["M", grid, 0, "h", grid, "m", 0, -k, "h", w, "v", 2 * k, "h", -w, "z"]
            }],
            ["text", {
              class: ["dff", siglabel(node)],
              x: grid / 2,
              y: k - 4
            }, "ff\xA0"],
            // \uFB00
            ["text", {
              class: siglabel(node),
              x: w / 2 + 2 * grid,
              y: k - 4
            }, node.name]
          ]);
        }
        return res.concat([["text", {
          class: siglabel(node),
          x: 2 * grid + w / 2,
          y: k - 4
        }, node.name]]);
      };
      var renderOutput = (node, ch, reuse) => {
        const label = node.name;
        const w = ceil(f.getWidth(label), grid);
        const k = f.getHeight() / 2 + 1 | 0;
        const h = Math.max(ch, 2 * k + 8);
        const res = ["g", { w, h }].concat(
          reuse ? [] : [["path", {
            class: ["mark", signed(node)],
            d: ["M", 0, -k, "h", w - k, "l", k, k, "l", -k, k, "h", -(w - k), "z"]
          }]],
          [["text", {
            class: siglabel(node),
            x: w / 2,
            y: k - 4
          }, node.name]]
        );
        return res;
      };
      var renderInput = (node, ch) => {
        const label = node.name;
        const w = ceil(f.getWidth(label) + 5, grid);
        const k = f.getHeight() / 2 + 1 | 0;
        const h = Math.max(ch, 2 * k + 8);
        const res = [
          "g",
          { w, h },
          ["title", {}, node.width],
          ["path", {
            class: ["mark", signed(node), widther(node.width)],
            d: ["M", 0, -h / 2 + 6, "h", w - k, "l", k, k, "l", -k, k, "h", -(w - k), "z"]
          }],
          ["text", {
            class: siglabel(node),
            x: w / 2,
            y: k - 4
          }, node.name]
        ];
        return res;
      };
      var buf1 = ["m", 0, -12, "v", 24, "l", 22, -12, "z", "m", 24, 12];
      var circle = ["a", 4, 4, 0, 1, 1, 0, 0.01];
      var and1 = [
        "m",
        0,
        -10,
        "h",
        12,
        "a",
        10,
        10,
        0,
        1,
        1,
        0,
        20,
        "h",
        -12,
        "z",
        "m",
        22,
        10,
        "h",
        10
      ];
      var or1 = [
        "m",
        -2,
        10,
        "a",
        22,
        22,
        0,
        0,
        0,
        0,
        -20,
        "h",
        10,
        "a",
        20,
        20,
        0,
        0,
        1,
        17,
        10,
        "a",
        20,
        20,
        0,
        0,
        1,
        -17,
        10,
        "z",
        "m",
        26,
        -10,
        "h",
        8
      ];
      var xor1 = [
        "m",
        -2,
        -10,
        "a",
        22,
        22,
        0,
        0,
        1,
        0,
        20,
        "m",
        4,
        0,
        "a",
        22,
        22,
        0,
        0,
        0,
        0,
        -20,
        "h",
        10,
        "a",
        22,
        22,
        0,
        0,
        1,
        16,
        10,
        "a",
        22,
        22,
        0,
        0,
        1,
        -16,
        10,
        "z",
        "m",
        25,
        -10,
        "h",
        5
      ];
      var and2 = [
        "m",
        0,
        -20,
        "h",
        12,
        "a",
        20,
        20,
        0,
        1,
        1,
        0,
        40,
        "h",
        -12,
        "z"
      ];
      var or2 = [
        "m",
        -2,
        20,
        "a",
        40,
        40,
        0,
        0,
        0,
        0,
        -40,
        "a",
        33,
        33,
        0,
        0,
        1,
        34,
        20,
        "a",
        33,
        33,
        0,
        0,
        1,
        -34,
        20,
        "z"
      ];
      var xor2 = [
        "m",
        -2,
        -20,
        "a",
        40,
        40,
        0,
        0,
        1,
        0,
        40,
        "m",
        6,
        0,
        "a",
        40,
        40,
        0,
        0,
        0,
        0,
        -40,
        "a",
        30,
        30,
        0,
        0,
        1,
        28,
        20,
        "a",
        30,
        30,
        0,
        0,
        1,
        -28,
        20,
        "z"
      ];
      var circle2 = ["a", 20, 20, 0, 1, 0, 0, 0.01];
      var shapes = {
        not: buf1.concat(circle),
        and: and2,
        or: or2,
        xor: xor2,
        andr: and1,
        orr: or1,
        xorr: xor1,
        add: [
          "m",
          12,
          10,
          "v",
          -20,
          "m",
          -10,
          10,
          "h",
          20,
          "m",
          10,
          0
        ].concat(circle2),
        mul: [
          "m",
          20,
          8,
          "l",
          -16,
          -16,
          "m",
          0,
          16,
          "l",
          16,
          -16,
          "m",
          12,
          8
        ].concat(circle2),
        div: [
          "m",
          4,
          8,
          "l",
          16,
          -16,
          "m",
          12,
          8
        ].concat(circle2),
        rem: [
          "m",
          2,
          -6,
          "a",
          4,
          4,
          0,
          1,
          1,
          0,
          0.01,
          "m",
          2,
          14,
          "l",
          16,
          -16,
          "m",
          -6,
          14,
          "a",
          4,
          4,
          0,
          1,
          1,
          0,
          0.01,
          "m",
          18,
          -6
        ].concat(circle2),
        sub: [
          "m",
          22,
          0,
          "h",
          -20,
          "m",
          30,
          0
        ].concat(circle2)
      };
      var renderShape = (node, ch) => {
        const w = grid;
        const h = Math.max(ch, grid);
        const res = [
          "g",
          { w, h, class: "gate" },
          ["title", {}, node.width],
          ["path", {
            class: [signed(node), widther(node.width)],
            d: shapes[node.type]
          }]
        ];
        return res;
      };
      var renderBox = (node, ch) => {
        const w = grid;
        const h = Math.max(ch, grid);
        const hh = Math.max(node.arguments.length, 1) * grid;
        const res = [
          "g",
          { w, h, class: "gate", id: node.path },
          ["title", {}, node.width],
          ["rect", {
            class: [signed(node), widther(node.width)],
            width: grid,
            height: hh - 8,
            x: 0,
            y: -hh / 2 + 4
          }],
          ["text", { x: grid / 2, y: 5 }, symbols[node.type]]
        ];
        return res;
      };
      var slice = (hi, lo) => "[" + (hi < lo ? "" : hi === lo ? lo : hi + ":" + lo) + "]";
      var renderSlice = (node, ch) => {
        const [inp, p1, p2] = node.arguments;
        let label = node.type;
        switch (node.type) {
          case "head":
            label = slice(inp.width - 1, inp.width - p1.name);
            break;
          case "tail":
            label = slice(inp.width - p1.name - 1, 0);
            break;
          case "bits":
            label = slice(p1.name, p2.name);
            break;
          case "shl":
            label = "<< " + p1.name;
            break;
          case "shr":
            label = ">> " + p1.name;
            break;
          case "pad":
            label = p1.name <= inp.width ? "=" : "ext";
        }
        const w = ceil(f.getWidth(label) + 5, grid);
        const h = Math.max(ch, grid);
        const res = [
          "g",
          { w, h },
          ["title", {}, node.type],
          ["rect", { class: "literal", width: w - 4, height: grid - 4, x: 2, y: 2 - grid / 2 }],
          ["text", { class: "parameter", x: w / 2, y: 5 }, label]
        ];
        return res;
      };
      var renderMux = (node, ch) => {
        const w = grid;
        const h = Math.max(ch, grid);
        const res = [
          "g",
          { w, h, class: "gate" },
          ["title", {}, node.width],
          ["path", {
            class: [signed(node), widther(node.width)],
            d: ["M", 0, -grid / 4 * 3, "l", grid, grid / 2, "v", grid / 4 * 5, "l", -grid, grid / 2, "z"]
          }],
          ["path", {
            class: "unsigned",
            d: ["M", 0, -grid, "h", grid / 2, "v", grid / 2]
          }],
          ["text", { x: grid / 4, y: 5 }, 0],
          ["text", { x: grid / 4, y: grid + 5 }, 1]
        ];
        return res;
      };
      var renderOther = (node, ch) => {
        const w = 2 * grid;
        const h = Math.max(ch, grid);
        return [
          "g",
          { w, h },
          ["path", { class: "mark", d: ["M", 0, 0, "L", grid, h / 2, "V", h] }],
          ["text", { class: "label", x: grid / 2, y: h / 2 + 5 }, node.type],
          ["title", ["tspan", node.type]]
        ];
      };
      var renderCvt = (node, ch) => {
        const w = 2 * grid;
        const h = Math.max(ch, 3);
        return [
          "g",
          { w, h },
          ["line", {
            class: [
              signed(node),
              widther(node.width)
            ],
            x1: 0,
            y1: 0,
            x2: grid,
            y2: 0
          }],
          ["line", {
            class: [
              signed(node),
              widther(node.width)
            ],
            x1: grid,
            y1: 0,
            x2: 2 * grid,
            y2: 0
          }]
        ];
      };
      var lut = {
        input: renderInput,
        output: renderOutput,
        wire: renderWire,
        reg: renderReg,
        regr: renderReg,
        rega: renderReg,
        Int: renderLiteral,
        asSInt: renderCvt,
        asUInt: renderCvt,
        cvt: renderCvt,
        tail: renderSlice,
        head: renderSlice,
        bits: renderSlice,
        shl: renderSlice,
        shr: renderSlice,
        pad: renderSlice,
        mux: renderMux,
        parameter: renderParameter,
        other: renderOther
      };
      var getBody = (node, ch, reuse) => (shapes[node.type] && renderShape || lut[node.type] || symbols[node.type] && renderBox || lut.other)(node, ch, reuse);
      var wire = (arg, x, y1, y2) => {
        const klass = [
          signed(arg),
          widther(arg.width)
        ];
        if (y1 == y2) {
          return ["line", {
            class: klass,
            x1: x,
            y1,
            x2: x + grid,
            y2
          }];
        }
        return ["path", {
          class: klass,
          d: ["M", x, y1, "h", grid / 2, "v", y2 - y1, "h", grid / 2]
        }];
      };
      var tree = (node) => {
        let hTotal = node.hTotal;
        let wTotal = node.wTotal;
        let g = ["g", {}];
        let reuse = false;
        const args = (node.arguments || []).filter((arg) => arg.type !== "parameter");
        if (wTotal === void 0) {
          const children = args.map(tree);
          ({ wTotal, hTotal } = children.reduce((res, e) => {
            res.wTotal = Math.max(res.wTotal, e[1].w);
            res.hTotal += e[1].h;
            return res;
          }, { wTotal: 0, hTotal: 0 }));
          ({ g } = children.reduce((res, e, ei) => {
            res.g.push(["g", tt(wTotal - e[1].w, res.y), e]);
            res.g.push(wire(
              args[ei],
              wTotal,
              res.y + e[1].h / 2,
              hTotal / 2 + (ei - children.length / 2 + 0.5) * grid
            ));
            res.y += e[1].h;
            return res;
          }, { y: 0, g }));
          node.wTotal = wTotal;
          hTotal = node.hTotal = Math.max(hTotal, grid);
        } else {
          reuse = true;
          hTotal = node.hTotal = grid;
        }
        const body = getBody(node, hTotal, reuse);
        g.push(["g", tt(wTotal + grid, hTotal / 2), body]);
        g[1].w = wTotal + grid + body[1].w;
        g[1].h = body[1].h;
        return g;
      };
      var excluder = (node) => {
        switch (node.type) {
          case "input":
          case "wire":
          case "reg":
          case "regr":
            return false;
        }
        return true;
      };
      var forest = (circuit) => {
        const res = ["g", tt(0.5, 0.5)];
        const modBackGround = ["rect", { x: -grid / 2, y: -grid, height: 1.5 * grid }];
        let w = 256;
        let h = grid / 2;
        circuit.map((mod) => {
          res.push([
            "g",
            tt(grid, h + grid),
            modBackGround,
            ["text", { class: "modName" }, mod.name]
          ]);
          h += 2 * grid;
          mod.body.filter(excluder).map((node) => {
            const e = tree(node);
            res.push(["g", tt(0, h), e]);
            h += e[1].h;
            w = Math.max(w, e[1].w);
          });
          h += grid;
        });
        res[1].w = w + grid;
        res[1].h = h + grid;
        modBackGround[1].width = w;
        return res;
      };
      module.exports = forest;
    }
  });

  // lib/fir-render.js
  var require_fir_render = __commonJS({
    "lib/fir-render.js"(exports, module) {
      "use strict";
      var genSvg = require_gen_svg();
      var forest = require_fir_forest();
      var render = (circuit) => {
        const body = forest(circuit);
        const { w, h } = body[1];
        return genSvg(w, h).concat([body]);
      };
      module.exports = render;
    }
  });

  // lib/logi2ml.js
  var require_logi2ml = __commonJS({
    "lib/logi2ml.js"(exports, module) {
      "use strict";
      var renderAssign = require_render_assign();
      var logi2ml = (logi) => {
        const res = [
          "div",
          { class: "logi" },
          ["div", { class: "netlist" }, "netlist"]
        ];
        for (const module2 of logi.modules) {
          res.push(["div", { class: "module" }, "module ", module2.name]);
          res.push(renderAssign(0, { assign: module2.cones }));
        }
        return res;
      };
      module.exports = logi2ml;
    }
  });

  // lib/schema.js
  var require_schema = __commonJS({
    "lib/schema.js"(exports, module) {
      "use strict";
      var ref = (name) => ({ $ref: "#/definitions/" + name });
      var strOrNum = [{ type: "string" }, { type: "number" }];
      var attributes = {
        type: "object",
        description: "Node attributes (only as the second element)",
        properties: {
          width: { type: "integer", minimum: 0, description: "Bus width (0 - zero-width, 1 - scalar wire, >1 - vector bus)" },
          label: { type: "string", description: "Output label / tooltip" },
          dir: { enum: ["in", "out"], description: "Port direction, draws chevron-shaped port box" },
          instance: { type: "string", description: "Instance name (pin / pout / pinout)" },
          pin: { type: "string", description: "Pin name (pin / pout / pinout)" },
          imm: { oneOf: strOrNum, description: `Folded immediate literal appended to the operator label, e.g. "8'h55"` },
          module: { type: "string", description: "Source module (tooltip / cross-reference)" },
          name: { type: "string", description: "Source name (tooltip / cross-reference)" },
          loc: { type: "string", description: "Source location (tooltip / cross-reference)" },
          nodeId: { oneOf: strOrNum, description: "Node id (cross-reference)" },
          siteKey: { oneOf: strOrNum, description: "Site key (cross-reference)" }
        }
      };
      var assignTree = {
        title: "logic expression",
        description: [
          'Logic expression tree: wire name (string) or ["op", {attributes}?, ...operands].',
          "Shape gates: & | ^ (AND OR XOR), ~& ~| ~^ (NAND NOR XNOR), ~ (NOT), buf1, + - * / %, aliases and or xor andr orr xorr add sub mul input;",
          "IEC boxes: BUF INV AND NAND OR NOR XOR XNOR eq ne slt sle sgt sge ult ule ugt uge box CONCAT case casez casex;",
          'MUX; flip-flops ff[n][e][c|p[n]][r|s[n]] (e.g. ff, ffe, ffr, ffnecrn); bit slice "[7:0]";',
          '"=" with name + expression ["=", "net", expr] labels an intermediate net;',
          'pin / pout / pinout with {"instance", "pin"} attributes draw module ports;',
          "any other string is drawn as a labeled box."
        ].join("\n"),
        oneOf: [
          { type: "string", description: "Wire / input name" },
          {
            type: "array",
            minItems: 1,
            items: {
              description: "First item: operator (gate type) or output / leaf name; second item: optional attributes object; then operands",
              examples: ["&", "|", "^", "~", "~&", "~|", "~^", "+", "-", "*", "=", "MUX", "ff", "ffe", "ffr", "CONCAT", "eq", "[7:0]", "pin", "pout"],
              anyOf: [
                ref("assignTree"),
                attributes
              ]
            }
          }
        ]
      };
      module.exports = {
        $schema: "http://json-schema.org/draft-07/schema#",
        type: "object",
        title: "logic circuit",
        description: "WaveDrom logic circuit (schematic) diagram\nhttps://wavedrom.com/tutorial2.html",
        required: ["assign"],
        properties: {
          assign: {
            type: "array",
            description: 'List of assignments, one cone per item: ["out", expression], e.g. ["z", ["&", "a", ["~", "b"]]]',
            items: {
              description: 'Assignment cone ["out", expression]',
              allOf: [
                { type: "array", minItems: 2 },
                ref("assignTree")
              ],
              examples: [["z", ["&", "a", ["~", "b"]]]]
            }
          },
          config: {
            type: "object",
            description: "Rendering options",
            properties: {
              fontWidth: { type: "number", exclusiveMinimum: 0, default: 7.23, description: "Average character width (px) used for label box sizing" },
              treeSpacing: { type: "number", minimum: 0, default: 16, description: "Vertical space (px) between assignment trees" }
            }
          }
        },
        definitions: {
          assignTree
        }
      };
    }
  });

  // lib/index.js
  var require_index = __commonJS({
    "lib/index.js"(exports) {
      var renderAssign = require_render_assign();
      var r = require_r();
      var fir = require_fir_render();
      var logi2ml = require_logi2ml();
      var schema = require_schema();
      exports.renderAssign = renderAssign;
      exports.r = r;
      exports.fir = fir;
      exports.logi2ml = logi2ml;
      exports.schema = schema;
    }
  });
  return require_index();
})();
(function(r){if(typeof define=='function'&&define.amd){define([],()=>logidrom)}else if(typeof module=='object'&&module.exports){module.exports=logidrom}else{r.logidrom=logidrom}})(typeof self!=='undefined'?self:this);
