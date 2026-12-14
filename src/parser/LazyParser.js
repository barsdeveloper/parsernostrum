import Parser from "./Parser.js"

/**
 * @template T
 * @extends Parser<T>
 */
export default class LazyParser extends Parser {

    #parser

    /** @type {Parser<T>} */
    #resolvedParser

    /** @param {() => Parsernostrum<T>} parser */
    constructor(parser) {
        super()
        this.#parser = parser
    }

    /**
     * @param {PathNode} path
     * @param {Number} index
     */
    makePath(path, index) {
        return path
    }

    /**
     * @param {Context} context
     * @param {PathNode} path
     */
    isHighlighted(context, path) {
        if (super.isHighlighted(context, path)) {
            // If LazyParser is highlighted, then highlight its child
            const childrenPath = { parent: path, current: this.#resolvedParser, index: 0 }
            context.highlighted = context.highlighted instanceof Parser ? this.#resolvedParser : childrenPath
        }
        return false
    }

    resolve() {
        if (!this.#resolvedParser) {
            this.#resolvedParser = this.#parser().getParser()
        }
        return this.#resolvedParser
    }

    /**
     * @param {Context} context
     * @param {Number} position
     * @param {PathNode} path
     * @param {Number} index
     * @returns {Result<T>}
     */
    parse(context, position, path, index) {
        this.resolve()
        this.parse = this.#resolvedParser.parse.bind(this.#resolvedParser)
        return this.parse(context, position, path, index)
    }

    /**
     * @protected
     * @param {Context} context
     * @param {String} indentation
     * @param {PathNode} path
     * @param {Number} index
     */
    doToString(context, indentation, path, index) {
        this.resolve()
        this.doToString = this.#resolvedParser.toString.bind(this.#resolvedParser)
        return this.doToString(context, indentation, path, index)
    }
}
