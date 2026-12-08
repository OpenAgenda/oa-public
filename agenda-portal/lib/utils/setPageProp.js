import _ from 'lodash';
import toScriptJson from './toScriptJson.js';

export default (req, path, value) => {
  if (!req.pageProps) {
    req.pageProps = _.pick(req.app.locals, [
      'iframable',
      'iframeParent',
      'lang',
      'uid',
      'root',
      'gaId',
      'cookieBannerLink',
      'requireConsent',
    ]);
  }

  _.set(req.pageProps, path, value);

  // Written into an inline `<script>` by layout.bottom.hbs (`{{{pageProps}}}`),
  // and it carries labels contributors type (locations, filter options).
  req.data.pageProps = toScriptJson(req.pageProps, null, 2);
};
