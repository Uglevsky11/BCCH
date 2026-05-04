javascript
// Uglevsky-clothing-mod/dist/main.js
(() => {
    // 等待 BCModSdk 加载完成
    const init = async (BCModSdk) => {
        'use strict';
        const ModUtils = await import('https://cdn.jsdelivr.net/npm/@sugarch/bc-mod-utility@1.0.12/lib/mod-utils.min.js');
        const ModManager = ModUtils?.ModManager;
        const logger = new ModUtils.Logger({
            isEnable: true,
            name: "UglevskyClothingMod"
        });
        ModManager.add({
            id: "Uglevsky Clothing Mod",
            name: "Uglevsky Clothing Mod",
            version: "1.0.0",
            author: "Uglevsky",
            onInit: async (mod) => {
                logger.log('我的服装拓展插件启动了！');

                /// ================= 你需要修改的部分 ================= ///
                // 你的新衣服信息
                const myClothing = {
                    Name: "My Custom Suit",        // 游戏内显示的衣服名称
                    // Group 是衣服的位置，例如 "Suit" 是套装
                    Group: "Suit",
                    Icon: "Icons/my_suit_icon.png", // 图标的路径
                    // Asset 是衣服的图片
                    Asset: {
                    },
                    // 如果你的衣服有男女不同版本，在这里设置
                    Female: {
                        Asset: {
                            Name: "FemaleSuit.png"
                        }
                    },
                    Male: {
                        Asset: {
                            Name: "MaleSuit.png"
                        }
                    },
                    // 对衣服的其他设置
                    Set: [],
                    Extended: false,
                    AllowDye: false,
                    AllowQuantity: false,
                    IsUnusual: false,
                    Price: 0,
                    Reassure: false,
                    Type: [],
                };
                // 使用 BCModSdk 的具体 API 添加衣服到游戏
                BCModSdk.registerItem(myClothing);
                /// ================= 你需要修改的部分 ================= ///
            }
        });
    };
    // 等待 BCModSdk 加载并启动插件
    const waitForModSdk = () => {
        if (window.BCModSdk) {
            init(window.BCModSdk);
        } else {
            setTimeout(waitForModSdk, 100);
        }
    };
    waitForModSdk();
})();