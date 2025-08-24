
import Comprehension from './Comprehension';
import VoiceRecord from './VoiceRecord';
import WritingInput from './WritingInput';
import MultipleChoice from './MultipleChoice';
import CheckBox from './CheckBox';
import GapFill from './GapFill';
import DragDrop from './DragDrop';
import RememberMe from './RememberMe';

const QuestionFactory = ({ question }) => {
  const {  subType } = question;
  const qType=question.QuestionType?.qType
  if (qType?.toLowerCase() === 'comprehension') {
    return <Comprehension question={question} />;
  }

  if (qType?.toLowerCase() === 'speaking') {
    return <VoiceRecord question={question} />;
  }

  if (qType?.toLowerCase() === 'writing') {
    return <WritingInput question={question} />;
  }

  if (qType?.toLowerCase().includes('vocabulary') || qType?.toLowerCase().includes('grammer') || qType?.toLowerCase().includes('listening')) {
    switch (subType?.toLowerCase()) {
      case 'multiple choice':
        return <MultipleChoice question={question} />;
      case 'gapfill':
        return <GapFill question={question} />;
      case 'check box':
        return <CheckBox question={question} />;
      case 'drag drop':
        return <DragDrop question={question} />;
         case 'remember me':
        return <RememberMe question={question} />;
      default:
        return <p>Unknown subType: {subType}</p>;
    }
  }

  return <p>Unknown qType: {qType}</p>;
};

export default QuestionFactory;
