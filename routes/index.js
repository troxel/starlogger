var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'StarLogger' });
});

router.post('/', function(req, res, next) {
  var txt = req.body.txt;
  if (typeof txt !== 'string' || txt.trim() === '') {
    return res.status(400).render('index', {
      title: 'StarLogger',
      error: 'Text is required.'
    });
  }

  req.app.locals.db.query(
    'INSERT INTO `log` (`txt`, `utc`, `local`) VALUES (?, UTC_TIMESTAMP(), NOW())',
    [txt],
    function(err) {
      if (err) {
        console.error('Failed to insert log row:', err.message);
        return res.status(500).render('index', {
          title: 'StarLogger',
          error: 'Insert failed.'
        });
      }

      res.render('index', {
        title: 'StarLogger',
        success: 'Log inserted.'
      });
    }
  );
});

module.exports = router;
