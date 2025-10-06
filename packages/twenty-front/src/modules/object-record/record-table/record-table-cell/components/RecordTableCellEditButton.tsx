import { FieldContext } from '@/object-record/record-field/ui/contexts/FieldContext';
import { useGetButtonIcon } from '@/object-record/record-field/ui/hooks/useGetButtonIcon';
import { useIsFieldInputOnly } from '@/object-record/record-field/ui/hooks/useIsFieldInputOnly';
import { useRecordIndexContextOrThrow } from '@/object-record/record-index/contexts/RecordIndexContext';
import { RecordTableCellContext } from '@/object-record/record-table/contexts/RecordTableCellContext';
import { RecordTableCellButton } from '@/object-record/record-table/record-table-cell/components/RecordTableCellButton';
import { useOpenRecordTableCellFromCell } from '@/object-record/record-table/record-table-cell/hooks/useOpenRecordTableCellFromCell';
import { useContext } from 'react';
import { AppPath } from 'twenty-shared/types';
import { isDefined } from 'twenty-shared/utils';
import { IconArrowUpRight, IconPencil } from 'twenty-ui/display';
import { useNavigateApp } from '~/hooks/useNavigateApp';

export const RecordTableCellEditButton = () => {
  const { cellPosition } = useContext(RecordTableCellContext);

  const { openTableCell } = useOpenRecordTableCellFromCell();

  const navigate = useNavigateApp();
  const { recordId } = useContext(FieldContext);
  const { objectNameSingular } = useRecordIndexContextOrThrow();

  const isFieldInputOnly = useIsFieldInputOnly();
  const isFirstColumn = cellPosition.column === 0;
  const customButtonIcon = useGetButtonIcon();

  const buttonIcon = isFirstColumn
    ? IconArrowUpRight
    : isDefined(customButtonIcon)
      ? customButtonIcon
      : IconPencil;

  const handleButtonClick = () => {
    if (!isFieldInputOnly && isFirstColumn) {
      // openTableCell(undefined, false, true);
      navigate(AppPath.RecordShowPage, {
        objectNameSingular,
        objectRecordId: recordId,
      });
    } else {
      openTableCell();
    }
  };

  return (
    <RecordTableCellButton onClick={handleButtonClick} Icon={buttonIcon} />
  );
};
