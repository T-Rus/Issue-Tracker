'use strict';

module.exports = function (app, MyModel) {

  app.route('/api/issues/:project')
  
    .get(function (req, res){
      let project = req.params.project;
      let query = {
        project_name: project
      };

      if (req.query._id) {
        query._id = req.query._id
      };
      if (req.query.issue_title) {
        query.issue_title = req.query.issue_title
      };
      if (req.query.issue_text) {
        query.issue_text = req.query.issue_text
      };
      if (req.query.created_on) {
        query.created_on = req.query.created_on
      };
      if (req.query.updated_on) {
        query.updated_on = req.query.updated_on
      };
      if (req.query.created_by) {
        query.created_by = req.query.created_by
      };
      if (req.query.assigned_to) {
        query.assigned_to = req.query.assigned_to
      };
      if (req.query.open) {
        query.open = req.query.open
      };
      if (req.query.status_text) {
        query.status_text = req.query.status_text
      };

      MyModel.find(query, function(err, data) {
        if (err) return console.error(err);
        res.json(data);
      });
    })
    
    .post(function (req, res){
      let project = req.params.project;
      if (req.body.issue_title && req.body.issue_text && req.body.created_by) {
        let new_issue = new MyModel({
          project_name: project,
          issue_title: req.body.issue_title,
          issue_text: req.body.issue_text,
          created_on: new Date().toISOString(),
          updated_on: new Date().toISOString(),
          created_by: req.body.created_by,
          assigned_to: req.body.assigned_to || "",
          open: true,
          status_text: req.body.status_text || ""
        });


        new_issue.save(function(err, data) {
          if (err) return console.error(err);
          res.json(data);
        });

      } else {
        res.json({error: 'required field(s) missing'});
      };
    })
    
    .put(function (req, res){
      let project = req.params.project;
      
      if (req.body._id) {
        let query = {};
        if (req.body.issue_title) {
          query.issue_title = req.body.issue_title
        };
        if (req.body.issue_text) {
          query.issue_text = req.body.issue_text
        };
        if (req.body.created_by) {
          query.created_by = req.body.created_by
        };
        if (req.body.assigned_to) {
          query.assigned_to = req.body.assigned_to
        };
        if (req.body.status_text) {
          query.status_text = req.body.status_text
        };
        if (req.body.open) {
          query.open = req.body.open
        };

        if (Object.keys(query).length === 0 ) {
          res.json({
            error: 'no update field(s) sent',
            '_id': req.body._id
          })

        } else { 
          MyModel.findOneAndUpdate({
            '_id': req.body._id
          }, {
             ... query,
             updated_on: new Date().toISOString()
          }, {
            new: true
          }, function(err, data) {
            if (err) {
              //console.error(err)
              return res.json({
                error: 'could not update',
                '_id': req.body._id
              })
            };
            if (!data) {
              return res.json({
                  error: 'could not update',
                  '_id': req.body._id
                });
            }; 
            res.json({
              result: 'successfully updated',
              '_id': req.body._id
            });
          }) 
        };
        
        // ALTERNATIVE METHOD TO UPDATE DOCUMENT CHECKING FIRST IF ID IS VALID AND THEN IF THERE INFO TO UPDATE
        /*
        MyModel.findById(req.body._id, function (err, issue) {
          console.log(req.body._id);
          if (err) {
            console.error(err);
            return res.json({
                error: 'could not update',
                '_id': req.body._id
              });
          }; 
          if (!issue) {
            console.log('document not found');
            return res.json({
                error: 'could not update',
                '_id': req.body._id
              });
          }; 
          console.log(issue);
          if (Object.keys(query).length === 0) {
            console.log('no update field(s) sent');
            res.json({
              error: 'no update field(s) sent',
              '_id': req.body._id
            });
          } else {
            console.log(Object.keys(query));
            Object.keys(query).forEach(key => {
              issue[key] = query[key];
            });
            issue.updated_on = new Date().toISOString();
            console.log(issue);
            issue.save(function(err, data) {
              if (err) {
              console.error(err);
              return res.json({
                  error: 'could not update',
                  '_id': req.body._id
                });
              };
              console.log('successfully updated');
              res.json({
                result: 'successfully updated',
                '_id': req.body._id
              });
            });
          };
          
        });
      */
      } else {
          res.json({
            error: 'missing _id'
          })
      };
    })
    
    .delete(function (req, res){
      let project = req.params.project;
      if (req.body._id) {
        MyModel.findByIdAndRemove(req.body._id, function (err, data) {
          if (err) {
            //console.error(err);
            return res.json({
              error: 'could not delete',
              '_id': req.body._id
            })
          };
          if (!data) {
            res.json({
              error: 'could not delete',
              '_id': req.body._id
            });
          } else {
            res.json({
              result: 'successfully deleted',
              '_id': req.body._id
            });
          };
        });
      } else {
        res.json({
          error: 'missing _id'
        })
      };
    });
    
};
