"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const express_1 = __importDefault(require("express"));
exports.app = (0, express_1.default)();
exports.app.get('/', (_req, res) => {
    res.send('<h1>Demo Shop</h1>');
});
exports.app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
});
if (require.main === module) {
    const port = process.env.PORT || 3000;
    exports.app.listen(port, () => console.log(`App on port ${port}`));
}
