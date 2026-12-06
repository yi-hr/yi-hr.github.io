const __hexoLog = require('hexo-log')
const logger = typeof __hexoLog === 'function' ? __hexoLog() : (__hexoLog.default || __hexoLog.logger)()

hexo.on('ready', () => {
  const { version } = require('../../package.json')
  logger.info(`
  --------------------------bcxm--------------------------
                            ${version}       
`)                
})
