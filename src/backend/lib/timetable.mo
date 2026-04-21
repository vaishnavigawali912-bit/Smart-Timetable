import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Types "../types/timetable";
import Common "../types/common";

module {
  public func addEntry(
    classes : List.List<Types.ClassEntry>,
    nextId : Nat,
    input : Types.ClassInput,
  ) : (Types.AddResult, Nat) {
    Runtime.trap("not implemented");
  };

  public func updateEntry(
    classes : List.List<Types.ClassEntry>,
    id : Common.ClassId,
    input : Types.ClassInput,
  ) : Types.UpdateResult {
    Runtime.trap("not implemented");
  };

  public func deleteEntry(
    classes : List.List<Types.ClassEntry>,
    id : Common.ClassId,
  ) : Types.DeleteResult {
    Runtime.trap("not implemented");
  };

  public func getAll(classes : List.List<Types.ClassEntry>) : [Types.ClassEntry] {
    Runtime.trap("not implemented");
  };

  public func hasOverlap(
    classes : List.List<Types.ClassEntry>,
    day : Nat,
    startTime : Common.TimeString,
    endTime : Common.TimeString,
    excludeId : ?Common.ClassId,
  ) : Bool {
    Runtime.trap("not implemented");
  };
};
