import List "mo:core/List";
import Types "types/timetable";
import Common "types/common";
import TimetableApi "mixins/timetable-api";

actor {
  let classes = List.empty<Types.ClassEntry>();
  let nextClassId : Common.Counter = { var value = 0 };

  include TimetableApi(classes, nextClassId);
};
