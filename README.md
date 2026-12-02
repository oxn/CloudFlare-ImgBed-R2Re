# CloudFlare-ImgBed-R2Re

CloudFlare-ImgBed R2 文件记录恢复功能的简单安装包。

## 安装方法

1. 点击仓库页面的 **Code → Download ZIP**，下载并解压。
2. 打开解压后的目录，将里面的 `extensions` 和 `functions` 两个文件夹，复制到你的 `CloudFlare-ImgBed` 主程序根目录。
3. 如果系统提示合并文件夹，选择合并；不要删除或覆盖主程序中的其他文件。
4. 将新增的文件提交并推送到你用于部署的 `CloudFlare-ImgBed` 分支。
5. 按原来的方式重新部署 `CloudFlare-ImgBed`。

## 使用

部署成功后，使用原图床域名访问（推荐小写标准地址）：

```
https://你的图床域名/r2re/
```

同时兼容大写路径：

```
https://你的图床域名/R2RE/
```

未登录时，页面中的后台登录入口会跳转到 `/adminLogin`。

请先登录 ImgBed 管理后台，并确保已配置管理员账号和密码。恢复功能会使用原版管理员登录状态及权限。

## 本包包含的文件

```
extensions/r2-recovery/index.js
functions/r2re/index.js
functions/r2re/[[path]].js
```

以上文件直接取自 [CloudFlare-ImgBed 的 M 分支](https://github.com/oxn/CloudFlare-ImgBed/tree/M)。

本包只是把 M 分支新增的文件整理在一起，方便复制安装；不是独立 Worker，也不需要单独部署或配置新的 Cloudflare 服务。

## 注意

恢复前请先备份 ImgBed 使用的数据库。恢复功能只补充数据库中缺失的文件记录，不会删除 R2 文件。由于 R2 无法还原全部历史元数据，恢复后的记录可能缺少原始上传信息。

## 上游项目

[MarSeventh/CloudFlare-ImgBed](https://github.com/MarSeventh/CloudFlare-ImgBed)
