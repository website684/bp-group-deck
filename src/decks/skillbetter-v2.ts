import { page, record, screen } from './product-walkthrough'

const design = 'product/figma/skilling/'
const admin = 'product/gobetter/lms/'

export const skillbetterV2Slides = [
  page('lv-intro','dark','skillBetter LMS','What happens after you assign a course?',
    'Follow the learner from the home feed to an assessment. Then take the training manager’s seat to prepare the next cohort.',
    screen(design+'mobile-learning-home-new-feed.png','Learner home · skillBetter design'), 'Ask the buyer to choose a real course and the group that needs it.'),
  page('lv-resume','light','The learner','Resume a mandatory course between shifts',
    'The learner sees the language, chapters and progress in one place. Opening the course again takes them back to the chapter they were working on.',
    screen(design+'course-details-progress-curriculum.png','Course detail · skillBetter design'), 'Point out the resume action and ask when learners have time during their shift.'),
  page('lv-download','light','The learner','Download the chapter before connectivity drops',
    'The download sheet shows which chapters can be saved to the phone. A learner can prepare before travelling to a site with patchy coverage.',
    screen(design+'skillbetter-mobile-offline-downloads-sheet.png','Chapter downloads · skillBetter design'), 'Demonstrate the available chapter types for the intended course.'),
  page('lv-test','dark','Assessment','Ask learners to recognise the right action',
    'A picture-based question lets the learner choose an answer and see the feedback. The trainer can use the result to decide which step needs another explanation.',
    screen(design+'skillbetter-mobile-image-mcq-feedback.png','Image question and answer feedback · skillBetter design'), 'Ask which common mistake would make a useful question for this role.'),
  page('lv-author','light','The training manager','Turn a familiar SOP into a course',
    'The course builder pairs the author’s inputs with a learner preview. Check the wording and sequence on a phone before assigning it to the team.',
    screen(admin+'course-builder-wizard-with-preview.jpg','goBetter Skilling · course builder and phone preview'), 'Ask the training owner to bring the current SOP and name its reviewer.'),
  page('lv-language','light','Content operations','See which translations need another pass',
    'Review language versions in one table. The content team can inspect the status, edit a version or retry a failed translation before release.',
    screen(design+'ai-course-translation-management.jpg','Translation management · skillBetter design'), 'Ask who signs off terminology and voice in each language.'),
  page('lv-journey','dark','Assignment','Give each role its own learning sequence',
    'Group the courses into a playlist. New joiners can follow induction in order while experienced workers take a refresher.',
    screen(design+'playlist-library-onboarding-journeys.jpg','Onboarding playlists · skillBetter design'), 'Agree which roles share an induction and which chapters need a separate track.'),
  page('lv-followup','light','Manager review','Who still needs help before the deadline?',
    'Review the assigned cohort by progress and assessment outcome. A reminder helps someone who has yet to start. A coaching conversation helps someone who needs another attempt.',
    record('Example cohort / 40 assigned',[['Passed','27 learners'],['Assessment retry due','3 learners'],['Course in progress','6 learners'],['Yet to start','4 learners']],'Illustrative review of one cohort · sample data'), 'Ask which manager owns follow-up at each site. Use the same assignment date and cohort for comparisons.'),
  page('lv-pilot','dark','Pilot decision','Choose one role and run its next induction',
    'Bring the SOP, nominate a trainer and agree a deadline. Review the results with the site manager before extending the course to another team.',
    record('First cohort review',[['Training lead','Approve course and languages'],['Site manager','Confirm assigned learners'],['At the deadline','Review passes and retries'],['After the course','Observe one task on shift']],'Agree the baseline and success criteria before launch.'), 'Measure completion using everyone assigned as the denominator. Ask which on-shift task demonstrates that learning transferred.'),
]
